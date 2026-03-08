import mongoose, { Schema, Document } from 'mongoose';

export interface IDoctor extends Document {
  name: string;
  specialization: string;
  qualification: string;
  experience: number;
  image: string;
  email: string;
  phone: string;
  bio: string;
  department: string;
  available: boolean;
  createdAt: Date;
}

const DoctorSchema: Schema = new Schema({
  name: { type: String, required: true },
  specialization: { type: String, required: true },
  qualification: { type: String, required: true },
  experience: { type: Number, required: true },
  image: { type: String, default: '/images/doctor-placeholder.jpg' },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  bio: { type: String, required: true },
  department: { type: String, required: true },
  available: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Doctor || mongoose.model<IDoctor>('Doctor', DoctorSchema);
