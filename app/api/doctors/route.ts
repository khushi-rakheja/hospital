import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Doctor from '@/lib/models/doctor';

export async function GET(request: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const specialization = searchParams.get('specialization');
    const location = searchParams.get('location');

    let query: any = {};

    if (specialization) {
      query.specialization = specialization;
    }

    if (location) {
      query.location = new RegExp(location, 'i');
    }

    const doctors = await Doctor.find(query).sort({ rating: -1 });

    return NextResponse.json({
      success: true,
      doctors,
      count: doctors.length
    });
  } catch (error: any) {
    console.error('Error fetching doctors:', error);
    return NextResponse.json({
      success: false,
      message: 'Failed to fetch doctors',
      error: error.message
    }, { status: 500 });
  }
}