import mongoose, { Document, Schema } from "mongoose";

export interface IFrame extends Document {
  timestamp: Date;
  frameData: string; // Base64 encoded image
  gesture?: string;
  text?: string;
  userId?: string;
}

const frameSchema: Schema = new Schema({
  timestamp: { type: Date, default: Date.now },
  frameData: { type: String, required: true }, // Base64 encoded image
  gesture: { type: String },
  text: { type: String },
  userId: { type: String },
});

// Add index for faster queries
frameSchema.index({ timestamp: -1 });
frameSchema.index({ userId: 1 });

export default mongoose.model<IFrame>("Frame", frameSchema);
