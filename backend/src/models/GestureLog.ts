import mongoose, { Document, Schema } from "mongoose";

export interface IGestureLog extends Document {
  timestamp: Date;
  gesture: string;
  text: string;
  audio?: string;
  userId?: string;
  alertTriggered: boolean;
}

const gestureLogSchema: Schema = new Schema({
  timestamp: { type: Date, default: Date.now },
  gesture: { type: String, required: true },
  text: { type: String, required: true },
  audio: { type: String }, // URL or base64 encoded audio
  userId: { type: String },
  alertTriggered: { type: Boolean, default: false }
});

export default mongoose.model<IGestureLog>("GestureLog", gestureLogSchema);
