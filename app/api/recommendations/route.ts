import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Doctor from '@/lib/models/doctor';
import { getRecommendedDoctors } from '@/lib/utils/recommendationEngine';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { symptoms, location } = body;

    if (!symptoms || symptoms.trim().length === 0) {
      return NextResponse.json({
        success: false,
        message: 'Please describe your symptoms'
      }, { status: 400 });
    }

    await connectDB();

    // Get all doctors
    const doctors = await Doctor.find({});

    if (doctors.length === 0) {
      return NextResponse.json({
        success: false,
        message: 'No doctors available'
      }, { status: 404 });
    }

    // Get recommendations
    const recommendations = getRecommendedDoctors(
      symptoms,
      doctors,
      location
    );

    if (recommendations.length === 0) {
      // If no specific match, return general physicians
      const generalDoctors = doctors
        .filter(d => d.specialization.includes('General Physician'))
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3)
        .map(doctor => ({
          doctor,
          score: 50,
          matchReasons: ['General consultation recommended']
        }));

      return NextResponse.json({
        success: true,
        recommendations: generalDoctors,
        message: 'Showing general physicians for your symptoms'
      });
    }

    return NextResponse.json({
      success: true,
      recommendations,
      count: recommendations.length
    });

  } catch (error: any) {
    console.error('Recommendation error:', error);
    return NextResponse.json({
      success: false,
      message: 'Failed to get recommendations',
      error: error.message
    }, { status: 500 });
  }
}