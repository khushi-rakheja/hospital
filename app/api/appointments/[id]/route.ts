import { NextResponse,NextRequest} from 'next/server';
import { getServerSession } from 'next-auth';
import connectDB from '@/lib/mongodb';
import Appointment from '@/lib/models/Appointment';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

// Cancel appointment
export async function PATCH(
  request: NextRequest,
  { params }: { params: any }   // 👈 loosen type here
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    await connectDB();

    const appointment = await Appointment.findById(params.id);

    if (!appointment) {
      return NextResponse.json(
        {
          success: false,
          message: "Appointment not found",
        },
        { status: 404 }
      );
    }

    // Check if appointment belongs to this patient
    if (appointment.patientEmail !== session.user.email) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized to cancel this appointment",
        },
        { status: 403 }
      );
    }

    // Update status to cancelled
    appointment.status = "cancelled";
    await appointment.save();

    return NextResponse.json({
      success: true,
      message: "Appointment cancelled successfully",
      appointment,
    });
  } catch (error: any) {
    console.error("Error cancelling appointment:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to cancel appointment",
        error: error.message,
      },
      { status: 500 }
    );
  }
}