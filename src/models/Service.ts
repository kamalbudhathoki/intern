import mongoose, { Schema, Document } from 'mongoose';

export interface IService extends Document {
  name: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
  createdAt: Date;
}

const ServiceSchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, default: 'FaHospital' },
  image: { type: String, default: '/images/service-placeholder.jpg' },
  features: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Service || mongoose.model<IService>('Service', ServiceSchema);
