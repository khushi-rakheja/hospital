import mongoose, { Schema, models } from 'mongoose';

export interface IPatient {
  email: string;
  password: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  medicalHistory?: string[];
  createdAt: Date;
}

const PatientSchema = new Schema<IPatient>({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: 0,
    max: 150,
  },
  gender: {
    type: String,
    required: [true, 'Gender is required'],
    enum: ['male', 'female', 'other'],
  },
  phone: {
    type: String,
    required: [true, 'Phone is required'],
    trim: true,
  },
  medicalHistory: {
    type: [String],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Patient = models.Patient || mongoose.model<IPatient>('Patient', PatientSchema);

export default Patient;