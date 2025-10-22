import express from 'express';
import Alert from '../models/Alert.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// In-memory storage for demo mode
const demoAlerts = [];
const isDemoMode = () => process.env.DEMO_MODE === 'true';

// All routes require authentication
router.use(authMiddleware);

// Get user's alerts
router.get('/', async (req, res) => {
  try {
    if (isDemoMode()) {
      const alerts = demoAlerts.filter(a => a.userId === req.userId);
      return res.json(alerts);
    }

    const alerts = await Alert.find({ userId: req.userId })
      .sort({ createdAt: -1 });
    
    res.json(alerts);
  } catch (error) {
    console.error('Get alerts error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create alert
router.post('/', async (req, res) => {
  try {
    const { coinId, coinName, coinSymbol, type, targetPrice, currentPrice } = req.body;

    if (!coinId || !coinName || !coinSymbol || !type || !targetPrice || !currentPrice) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!['above', 'below'].includes(type)) {
      return res.status(400).json({ message: 'Type must be "above" or "below"' });
    }

    if (isDemoMode()) {
      const alert = {
        _id: Date.now().toString(),
        userId: req.userId,
        coinId,
        coinName,
        coinSymbol,
        type,
        targetPrice,
        currentPrice,
        isActive: true,
        triggeredAt: null,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      demoAlerts.push(alert);
      return res.status(201).json(alert);
    }

    const alert = new Alert({
      userId: req.userId,
      coinId,
      coinName,
      coinSymbol,
      type,
      targetPrice,
      currentPrice,
      isActive: true
    });

    await alert.save();

    res.status(201).json(alert);
  } catch (error) {
    console.error('Create alert error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update alert
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive, triggeredAt } = req.body;

    if (isDemoMode()) {
      const alert = demoAlerts.find(a => a._id === id && a.userId === req.userId);
      if (!alert) {
        return res.status(404).json({ message: 'Alert not found' });
      }

      if (isActive !== undefined) alert.isActive = isActive;
      if (triggeredAt !== undefined) alert.triggeredAt = triggeredAt;
      alert.updatedAt = new Date();

      return res.json(alert);
    }

    const alert = await Alert.findOne({ _id: id, userId: req.userId });

    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    if (isActive !== undefined) alert.isActive = isActive;
    if (triggeredAt !== undefined) alert.triggeredAt = triggeredAt;

    await alert.save();

    res.json(alert);
  } catch (error) {
    console.error('Update alert error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete alert
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (isDemoMode()) {
      const index = demoAlerts.findIndex(a => a._id === id && a.userId === req.userId);
      if (index === -1) {
        return res.status(404).json({ message: 'Alert not found' });
      }
      demoAlerts.splice(index, 1);
      return res.json({ success: true, message: 'Alert deleted' });
    }

    const result = await Alert.findOneAndDelete({
      _id: id,
      userId: req.userId
    });

    if (!result) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    res.json({ success: true, message: 'Alert deleted' });
  } catch (error) {
    console.error('Delete alert error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
