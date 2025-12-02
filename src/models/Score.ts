import mongoose, { Document, Schema } from 'mongoose';
import { IUser } from './User';

export interface IScore extends Document {
  user: IUser['_id'];
  score: number;
  gameMode: 'standard' | 'fast';
  filters: Record<string, any>;
  createdAt: Date;
}

const scoreSchema: Schema = new Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  score: {
    type: Number,
    required: true,
  },
  gameMode: {
    type: String,
    enum: ['standard', 'fast'],
    default: 'standard',
  },
  filters: {
    type: Object,
    default: {},
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Index for faster leaderboard queries
scoreSchema.index({ score: -1 });
scoreSchema.index({ createdAt: -1 });

export default mongoose.model<IScore>('Score', scoreSchema);
