'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Appointment {
  _id: string;
  doctorName: string;
  date: string;
  timeSlot: string;
  symptoms: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export default function AppointmentsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await fetch('/api/appointments');
      const data = await response.json();
      if (data.success) {
        setAppointments(data.appointments);
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (appointmentId: string) => {
    if (!confirm('Are you sure you want to cancel this appointment?')) {
      return;
    }

    try {
      const response = await fetch(`/api/appointments/${appointmentId}`, {
        method: 'PATCH'
      });

      const data = await response.json();

      if (data.success) {
        alert('✅ Appointment cancelled successfully');
        fetchAppointments(); // Refresh list
      } else {
        alert(data.message || 'Failed to cancel appointment');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong. Please try again.');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'completed':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'confirmed':
        return '✅';
      case 'completed':
        return '✔️';
      case 'cancelled':
        return '❌';
      default:
        return '📋';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-700 font-semibold">Loading appointments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <Link href="/dashboard" className="text-blue-600 hover:underline text-sm">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-800 mt-2">
            My Appointments
          </h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
            <p className="text-gray-600 text-sm font-medium">Total</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">{appointments.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500">
            <p className="text-gray-600 text-sm font-medium">Pending</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">
              {appointments.filter(a => a.status === 'pending').length}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
            <p className="text-gray-600 text-sm font-medium">Confirmed</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">
              {appointments.filter(a => a.status === 'confirmed').length}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500">
            <p className="text-gray-600 text-sm font-medium">Completed</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">
              {appointments.filter(a => a.status === 'completed').length}
            </p>
          </div>
        </div>

        {/* Appointments List */}
        {appointments.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">📅</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No appointments yet</h2>
            <p className="text-gray-600 mb-6">Book your first appointment with a doctor</p>
            <Link
              href="/dashboard"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Find Doctors
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {appointments.map((appointment) => (
              <div
                key={appointment._id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    {/* Left Section */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        <div className="bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full w-16 h-16 flex items-center justify-center text-3xl flex-shrink-0">
                          👨‍⚕️
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-800 mb-1">
                            {appointment.doctorName}
                          </h3>
                          <div className="flex flex-wrap gap-2 mb-3">
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold border-2 ${getStatusColor(appointment.status)}`}>
                              {getStatusIcon(appointment.status)} {appointment.status.toUpperCase()}
                            </span>
                          </div>
                          
                          <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <span className="text-lg">📅</span>
                              <span className="font-medium">
                                {new Date(appointment.date).toLocaleDateString('en-US', {
                                  weekday: 'long',
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric'
                                })}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-lg">🕐</span>
                              <span className="font-medium">{appointment.timeSlot}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Symptoms */}
                      <div className="mt-4 bg-gray-50 rounded-lg p-4">
                        <p className="text-sm font-semibold text-gray-700 mb-1">Symptoms:</p>
                        <p className="text-sm text-gray-600">{appointment.symptoms}</p>
                      </div>

                      <p className="text-xs text-gray-500 mt-3">
                        Booked on: {new Date(appointment.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    {/* Right Section - Actions */}
                    <div className="flex flex-col gap-3 md:w-48">
{appointment.status === 'pending' && (
<button
onClick={() => handleCancel(appointment._id)}
className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors font-semibold text-sm"
>
Cancel Appointment
</button>
)}
{appointment.status === 'confirmed' && (
<div className="bg-green-50 border-2 border-green-200 rounded-lg p-3 text-center">
<p className="text-sm font-semibold text-green-800">✅ Confirmed</p>
<p className="text-xs text-green-600 mt-1">See you soon!</p>
</div>
)}
{appointment.status === 'completed' && (
<div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-3 text-center">
<p className="text-sm font-semibold text-blue-800">✔️ Completed</p>
</div>
)}
{appointment.status === 'cancelled' && (
<div className="bg-red-50 border-2 border-red-200 rounded-lg p-3 text-center">
<p className="text-sm font-semibold text-red-800">❌ Cancelled</p>
</div>
)}
</div>
</div>
</div>
</div>
))}
</div>
)}
</main>
</div>
);
}