import mongoose, { Schema, models } from 'mongoose';

export interface IDoctor {
  name: string;
  specialization: string[];
  experience: number;
  rating: number;
  availability: {
    days: string[];
    hours: string;
  };
  department: string;
  qualifications: string[];
  consultationFee: number;
  languages: string[];
  location: string;
  image?: string;
}

const DoctorSchema = new Schema<IDoctor>({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  specialization: {
    type: [String],
    required: true,
  },
  experience: {
    type: Number,
    required: true,
    min: 0,
  },
  rating: {
    type: Number,
    required: true,
    min: 0,
    max: 5,
    default: 0,
  },
  availability: {
    days: [String],
    hours: String,
  },
  department: {
    type: String,
    required: true,
  },
  qualifications: {
    type: [String],
    default: [],
  },
  consultationFee: {
    type: Number,
    required: true,
    min: 0,
  },
  languages: {
    type: [String],
    default: ['English'],
  },
  location: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: '/doctor-placeholder.jpg',
  },
});

const Doctor = models.Doctor || mongoose.model<IDoctor>('Doctor', DoctorSchema);

export default Doctor;