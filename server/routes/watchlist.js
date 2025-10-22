import express from 'express';
import Watchlist from '../models/Watchlist.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// In-memory storage for demo mode
const demoWatchlists = [];
const isDemoMode = () => process.env.DEMO_MODE === 'true';

// All routes require authentication
router.use(authMiddleware);

// Get user's watchlist
router.get('/', async (req, res) => {
  try {
    if (isDemoMode()) {
      const watchlist = demoWatchlists.filter(w => w.userId === req.userId);
      return res.json(watchlist);
    }

    const watchlist = await Watchlist.find({ userId: req.userId })
      .sort({ addedAt: -1 });
    
    res.json(watchlist);
  } catch (error) {
    console.error('Get watchlist error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add coin to watchlist
router.post('/', async (req, res) => {
  try {
    const { coinId } = req.body;

    if (!coinId) {
      return res.status(400).json({ message: 'coinId is required' });
    }

    if (isDemoMode()) {
      const existing = demoWatchlists.find(w => w.userId === req.userId && w.coinId === coinId);
      if (existing) {
        return res.status(400).json({ message: 'Coin already in watchlist' });
      }

      const watchlistItem = {
        _id: Date.now().toString(),
        userId: req.userId,
        coinId,
        addedAt: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      };

      demoWatchlists.push(watchlistItem);
      return res.status(201).json(watchlistItem);
    }

    const existing = await Watchlist.findOne({ 
      userId: req.userId, 
      coinId 
    });

    if (existing) {
      return res.status(400).json({ message: 'Coin already in watchlist' });
    }

    const watchlistItem = new Watchlist({
      userId: req.userId,
      coinId,
      addedAt: new Date()
    });

    await watchlistItem.save();

    res.status(201).json(watchlistItem);
  } catch (error) {
    console.error('Add to watchlist error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Remove coin from watchlist
router.delete('/:coinId', async (req, res) => {
  try {
    const { coinId } = req.params;

    if (isDemoMode()) {
      const index = demoWatchlists.findIndex(w => w.userId === req.userId && w.coinId === coinId);
      if (index === -1) {
        return res.status(404).json({ message: 'Coin not found in watchlist' });
      }
      demoWatchlists.splice(index, 1);
      return res.json({ success: true, message: 'Removed from watchlist' });
    }

    const result = await Watchlist.findOneAndDelete({
      userId: req.userId,
      coinId
    });

    if (!result) {
      return res.status(404).json({ message: 'Coin not found in watchlist' });
    }

    res.json({ success: true, message: 'Removed from watchlist' });
  } catch (error) {
    console.error('Remove from watchlist error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Sync watchlist (for migration from localStorage)
router.post('/sync', async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items)) {
      return res.status(400).json({ message: 'items must be an array' });
    }

    if (isDemoMode()) {
      // Remove existing watchlist items for this user
      const filtered = demoWatchlists.filter(w => w.userId !== req.userId);
      demoWatchlists.length = 0;
      demoWatchlists.push(...filtered);

      // Add new items
      const newItems = items.map(item => ({
        _id: Date.now().toString() + Math.random(),
        userId: req.userId,
        coinId: item.coinId,
        addedAt: item.addedAt || new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      }));

      demoWatchlists.push(...newItems);
      const syncedWatchlist = demoWatchlists.filter(w => w.userId === req.userId);
      return res.json(syncedWatchlist);
    }

    await Watchlist.deleteMany({ userId: req.userId });

    const watchlistItems = items.map(item => ({
      userId: req.userId,
      coinId: item.coinId,
      addedAt: item.addedAt || new Date()
    }));

    if (watchlistItems.length > 0) {
      await Watchlist.insertMany(watchlistItems);
    }

    const syncedWatchlist = await Watchlist.find({ userId: req.userId });
    
    res.json(syncedWatchlist);
  } catch (error) {
    console.error('Sync watchlist error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
