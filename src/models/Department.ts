import mongoose, { Schema, Document } from 'mongoose';

export interface IDepartment extends Document {
  name: string;
  description: string;
  image: string;
  services: string[];
  headDoctor: string;
  createdAt: Date;
}

const DepartmentSchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, default: '/images/department-placeholder.jpg' },
  services: [{ type: String }],
  headDoctor: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Department || mongoose.model<IDepartment>('Department', DepartmentSchema);
