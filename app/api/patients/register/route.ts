import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/mongodb';
import Patient from '@/lib/models/patient';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, name, age, gender, phone } = body;

    // Validation
    if (!email || !password || !name || !age || !gender || !phone) {
      return NextResponse.json(
        { success: false, message: 'All fields are required' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, message: 'Password must be at least 6 characters' },
        { status: 400 }
      );
    }

    await connectDB();

    // Check if patient already exists
    const existingPatient = await Patient.findOne({ email: email.toLowerCase() });
    
    if (existingPatient) {
      return NextResponse.json(
        { success: false, message: 'Email already registered' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create new patient
    const patient = await Patient.create({
      email: email.toLowerCase(),
      password: hashedPassword,
      name,
      age: Number(age),
      gender,
      phone,
      medicalHistory: []
    });

    return NextResponse.json({
      success: true,
      message: 'Registration successful',
      patient: {
        id: patient._id,
        email: patient.email,
        name: patient.name
      }
    }, { status: 201 });

  } catch (error: any) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { success: false, message: 'Registration failed', error: error.message },
      { status: 500 }
    );
  }
}