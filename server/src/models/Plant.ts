import mongoose, { Document, Schema } from 'mongoose';

export interface IPlant extends Document {
  name: string;
  description: string;
}

const plantSchema = new Schema<IPlant>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model<IPlant>('Plant', plantSchema);
