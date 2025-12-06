'use client';

import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Doctor {
  _id: string;
  name: string;
  specialization: string[];
  experience: number;
  rating: number;
  department: string;
  consultationFee: number;
  availability: {
    days: string[];
    hours: string;
  };
  location: string;
  languages: string[];
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await fetch('/api/doctors');
      const data = await response.json();
      if (data.success) {
        setDoctors(data.doctors);
      }
    } catch (error) {
      console.error('Error fetching doctors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut({ redirect: true, callbackUrl: '/' });
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-700 font-semibold">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const specializations = [...new Set(doctors.flatMap(d => d.specialization))];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSpecialization = !selectedSpecialization || 
                                 doctor.specialization.includes(selectedSpecialization);
    return matchesSearch && matchesSpecialization;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-1">
                🏥 Hospital Patient System
              </h1>
              <p className="text-gray-600 text-lg">
                Welcome back, <span className="font-semibold text-blue-600">{session.user?.name}</span>!
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                href="/dashboard/recommendations"
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <span className="text-xl">🔍</span>
                Get Smart Recommendations
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors shadow-md hover:shadow-lg"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Doctors</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{doctors.length}</p>
              </div>
              <div className="bg-blue-100 rounded-full p-4">
                <span className="text-3xl">👨‍⚕️</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Specializations</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{specializations.length}</p>
              </div>
              <div className="bg-green-100 rounded-full p-4">
                <span className="text-3xl">⚕️</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Available Now</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{doctors.length}</p>
              </div>
              <div className="bg-purple-100 rounded-full p-4">
                <span className="text-3xl">✅</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">🔍</span>
            <h2 className="text-2xl font-bold text-gray-800">Find Your Doctor</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Search by name or specialization
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Type to search doctors..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Filter by specialization
              </label>
              <select
                value={selectedSpecialization}
                onChange={(e) => setSelectedSpecialization(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
              >
                <option value="">All Specializations ({doctors.length})</option>
                {specializations.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {(searchTerm || selectedSpecialization) && (
            <div className="mt-4 flex items-center justify-between bg-blue-50 px-4 py-3 rounded-lg">
              <p className="text-blue-800 font-medium">
                Showing {filteredDoctors.length} of {doctors.length} doctors
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedSpecialization('');
                }}
                className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doctor) => (
              <div
                key={doctor._id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-300 transform hover:-translate-y-1"
              >
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-32 relative">
                  <div className="absolute -bottom-12 left-6">
                    <div className="bg-white rounded-full p-2 shadow-lg">
                      <div className="bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full w-20 h-20 flex items-center justify-center text-3xl">
                        👨‍⚕️
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-16 px-6 pb-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {doctor.name}
                  </h3>
                  
                  <div className="mb-4">
                    <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
                      {doctor.specialization[0]}
                    </span>
                    {doctor.specialization.length > 1 && (
                      <span className="inline-block bg-gray-100 text-gray-700 text-sm px-2 py-1 rounded-full ml-2">
                        +{doctor.specialization.length - 1} more
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">📍</span>
                      <span>{doctor.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">💼</span>
                      <span>{doctor.experience} years experience</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">⭐</span>
                      <span className="font-semibold text-yellow-600">{doctor.rating.toFixed(1)}</span>
                      <span className="text-gray-500">rating</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">💰</span>
                      <span className="font-semibold text-green-600">₹{doctor.consultationFee}</span>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3 mb-4">
                    <p className="text-xs font-semibold text-gray-700 mb-1">
                      Available:
                    </p>
                    <p className="text-xs text-gray-600">
                      {doctor.availability.days.slice(0, 3).join(', ')}
                      {doctor.availability.days.length > 3 && '...'}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      {doctor.availability.hours}
                    </p>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs text-gray-500">
                      🗣️ {doctor.languages.join(', ')}
                    </p>
                  </div>

                  <Link
  href={`/dashboard/book/${doctor._id}`}
  className="block w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all font-semibold shadow-md hover:shadow-lg text-center"
>
  Book Appointment
</Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl shadow-md">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No doctors found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search or filters
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedSpecialization('');
              }}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Show All Doctors
            </button>
          </div>
        )}
      </main>
    </div>
  );
}