import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import connectDB from '@/lib/mongodb';
import Appointment from '@/lib/models/Appointment';
import Doctor from '@/lib/models/doctor';
import Patient from '@/lib/models/patient';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

// Create new appointment
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user?.email) {
      return NextResponse.json({
        success: false,
        message: 'Unauthorized'
      }, { status: 401 });
    }

    const body = await request.json();
    const { doctorId, date, timeSlot, symptoms } = body;

    if (!doctorId || !date || !timeSlot || !symptoms) {
      return NextResponse.json({
        success: false,
        message: 'All fields are required'
      }, { status: 400 });
    }

    await connectDB();

    // Get patient details
    const patient = await Patient.findOne({ email: session.user.email });
    if (!patient) {
      return NextResponse.json({
        success: false,
        message: 'Patient not found'
      }, { status: 404 });
    }

    // Get doctor details
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return NextResponse.json({
        success: false,
        message: 'Doctor not found'
      }, { status: 404 });
    }

    // Check if appointment already exists for same date and time
    const existingAppointment = await Appointment.findOne({
      doctorId,
      date: new Date(date),
      timeSlot,
      status: { $in: ['pending', 'confirmed'] }
    });

    if (existingAppointment) {
      return NextResponse.json({
        success: false,
        message: 'This time slot is already booked'
      }, { status: 400 });
    }

    // Create appointment
    const appointment = await Appointment.create({
      patientId: patient._id,
      doctorId: doctor._id,
      patientName: patient.name,
      patientEmail: patient.email,
      doctorName: doctor.name,
      date: new Date(date),
      timeSlot,
      symptoms,
      status: 'pending'
    });

    return NextResponse.json({
      success: true,
      message: 'Appointment booked successfully',
      appointment
    }, { status: 201 });

  } catch (error: any) {
    console.error('Appointment booking error:', error);
    return NextResponse.json({
      success: false,
      message: 'Failed to book appointment',
      error: error.message
    }, { status: 500 });
  }
}

// Get patient's appointments
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user?.email) {
      return NextResponse.json({
        success: false,
        message: 'Unauthorized'
      }, { status: 401 });
    }

    await connectDB();

    // Get patient
    const patient = await Patient.findOne({ email: session.user.email });
    if (!patient) {
      return NextResponse.json({
        success: false,
        message: 'Patient not found'
      }, { status: 404 });
    }

    // Get all appointments for this patient
    const appointments = await Appointment.find({ patientId: patient._id })
      .sort({ date: -1, createdAt: -1 });

    return NextResponse.json({
      success: true,
      appointments,
      count: appointments.length
    });

  } catch (error: any) {
    console.error('Error fetching appointments:', error);
    return NextResponse.json({
      success: false,
      message: 'Failed to fetch appointments',
      error: error.message
    }, { status: 500 });
  }
}