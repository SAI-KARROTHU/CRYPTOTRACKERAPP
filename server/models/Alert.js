import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  coinId: {
    type: String,
    required: true
  },
  coinName: {
    type: String,
    required: true
  },
  coinSymbol: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['above', 'below'],
    required: true
  },
  targetPrice: {
    type: Number,
    required: true
  },
  currentPrice: {
    type: Number,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  triggeredAt: {
    type: Date,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for efficient queries
alertSchema.index({ userId: 1, isActive: 1 });

const Alert = mongoose.model('Alert', alertSchema);

export default Alert;
