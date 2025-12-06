import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Doctor from '@/lib/models/doctor';

const sampleDoctors = [
  {
    name: "Dr. Sarah Johnson",
    specialization: ["Cardiologist", "Internal Medicine"],
    experience: 12,
    rating: 4.8,
    department: "Cardiology",
    availability: {
      days: ["Monday", "Wednesday", "Friday"],
      hours: "9:00 AM - 5:00 PM"
    },
    qualifications: ["MBBS", "MD Cardiology", "FACC"],
    consultationFee: 1500,
    languages: ["English", "Hindi"],
    location: "Mumbai",
    image: "/doctors/cardiologist.jpg"
  },
  {
    name: "Dr. Rajesh Kumar",
    specialization: ["General Physician", "Family Medicine"],
    experience: 8,
    rating: 4.5,
    department: "General Medicine",
    availability: {
      days: ["Monday", "Tuesday", "Thursday", "Friday"],
      hours: "10:00 AM - 6:00 PM"
    },
    qualifications: ["MBBS", "MD Internal Medicine"],
    consultationFee: 800,
    languages: ["English", "Hindi", "Tamil"],
    location: "Delhi",
    image: "/doctors/general.jpg"
  },
  {
    name: "Dr. Priya Sharma",
    specialization: ["Dermatologist"],
    experience: 10,
    rating: 4.7,
    department: "Dermatology",
    availability: {
      days: ["Tuesday", "Wednesday", "Saturday"],
      hours: "11:00 AM - 7:00 PM"
    },
    qualifications: ["MBBS", "MD Dermatology", "DDV"],
    consultationFee: 1200,
    languages: ["English", "Hindi"],
    location: "Bangalore",
    image: "/doctors/dermatologist.jpg"
  },
  {
    name: "Dr. Amit Patel",
    specialization: ["Orthopedic Surgeon", "Sports Medicine"],
    experience: 15,
    rating: 4.9,
    department: "Orthopedics",
    availability: {
      days: ["Monday", "Wednesday", "Friday", "Saturday"],
      hours: "9:00 AM - 4:00 PM"
    },
    qualifications: ["MBBS", "MS Orthopedics", "DNB"],
    consultationFee: 2000,
    languages: ["English", "Hindi", "Gujarati"],
    location: "Ahmedabad",
    image: "/doctors/orthopedic.jpg"
  },
  {
    name: "Dr. Anjali Verma",
    specialization: ["Pediatrician", "Child Specialist"],
    experience: 9,
    rating: 4.6,
    department: "Pediatrics",
    availability: {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      hours: "10:00 AM - 5:00 PM"
    },
    qualifications: ["MBBS", "MD Pediatrics"],
    consultationFee: 1000,
    languages: ["English", "Hindi"],
    location: "Pune",
    image: "/doctors/pediatrician.jpg"
  },
  {
    name: "Dr. Vikram Singh",
    specialization: ["Neurologist"],
    experience: 14,
    rating: 4.8,
    department: "Neurology",
    availability: {
      days: ["Tuesday", "Thursday", "Saturday"],
      hours: "2:00 PM - 8:00 PM"
    },
    qualifications: ["MBBS", "DM Neurology", "MD Medicine"],
    consultationFee: 1800,
    languages: ["English", "Hindi", "Punjabi"],
    location: "Chandigarh",
    image: "/doctors/neurologist.jpg"
  },
  {
    name: "Dr. Meera Reddy",
    specialization: ["Gynecologist", "Obstetrician"],
    experience: 11,
    rating: 4.7,
    department: "Gynecology",
    availability: {
      days: ["Monday", "Wednesday", "Friday", "Saturday"],
      hours: "10:00 AM - 6:00 PM"
    },
    qualifications: ["MBBS", "MS OBG", "FICOG"],
    consultationFee: 1300,
    languages: ["English", "Hindi", "Telugu"],
    location: "Hyderabad",
    image: "/doctors/gynecologist.jpg"
  },
  {
    name: "Dr. Arjun Mehta",
    specialization: ["Psychiatrist", "Mental Health Specialist"],
    experience: 7,
    rating: 4.5,
    department: "Psychiatry",
    availability: {
      days: ["Tuesday", "Thursday", "Friday"],
      hours: "11:00 AM - 7:00 PM"
    },
    qualifications: ["MBBS", "MD Psychiatry"],
    consultationFee: 1500,
    languages: ["English", "Hindi", "Marathi"],
    location: "Mumbai",
    image: "/doctors/psychiatrist.jpg"
  }
];

export async function GET() {
  try {
    await connectDB();

    // Clear existing doctors (optional - for testing)
    await Doctor.deleteMany({});

    // Insert sample doctors
    const doctors = await Doctor.insertMany(sampleDoctors);

    return NextResponse.json({
      success: true,
      message: `Successfully seeded ${doctors.length} doctors`,
      count: doctors.length
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: 'Failed to seed doctors',
      error: error.message
    }, { status: 500 });
  }
}