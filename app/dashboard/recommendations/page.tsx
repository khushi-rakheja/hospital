'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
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

interface Recommendation {
  doctor: Doctor;
  score: number;
  matchReasons: string[];
}

export default function RecommendationsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [symptoms, setSymptoms] = useState('');
  const [location, setLocation] = useState('');
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  if (status === 'unauthenticated') {
    router.push('/login');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setHasSearched(true);

    try {
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms, location })
      });

      const data = await response.json();

      if (data.success) {
        setRecommendations(data.recommendations);
      } else {
        alert(data.message || 'Failed to get recommendations');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50';
    if (score >= 60) return 'text-blue-600 bg-blue-50';
    if (score >= 40) return 'text-yellow-600 bg-yellow-50';
    return 'text-gray-600 bg-gray-50';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent Match';
    if (score >= 60) return 'Good Match';
    if (score >= 40) return 'Moderate Match';
    return 'Basic Match';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <Link href="/dashboard" className="text-blue-600 hover:underline text-sm">
                ← Back to Dashboard
              </Link>
              <h1 className="text-2xl font-bold text-gray-800 mt-1">
                Get Doctor Recommendations
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Symptom Input Form */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Tell us about your symptoms
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Describe your symptoms *
              </label>
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                required
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Example: I have been experiencing chest pain and shortness of breath for the past 2 days..."
              />
              <p className="text-sm text-gray-500 mt-1">
                Be as specific as possible for better recommendations
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preferred Location (Optional)
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Example: Mumbai, Delhi, Bangalore..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Finding Best Doctors...' : 'Get Recommendations'}
            </button>
          </form>
        </div>

        {/* Common Symptoms Guide */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <h3 className="font-semibold text-blue-900 mb-3">💡 Common Symptoms Examples:</h3>
          <div className="grid md:grid-cols-2 gap-3 text-sm text-blue-800">
            <div>• Chest pain, heart palpitations</div>
            <div>• Fever, cold, cough</div>
            <div>• Skin rash, acne, itching</div>
            <div>• Joint pain, back pain</div>
            <div>• Headache, migraine, dizziness</div>
            <div>• Anxiety, depression, stress</div>
            <div>• Stomach pain, digestion issues</div>
            <div>• Pregnancy, menstrual problems</div>
          </div>
        </div>

        {/* Recommendations Results */}
        {hasSearched && !loading && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {recommendations.length > 0 
                ? `Top ${recommendations.length} Recommended Doctors`
                : 'No Specific Match Found'}
            </h2>

            {recommendations.length === 0 ? (
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-8 text-center">
                <p className="text-gray-700 mb-4">
                  We couldn't find specific specialists for your symptoms.
                </p>
                <p className="text-gray-600">
                  We recommend consulting a General Physician for initial evaluation.
                </p>
                <Link
                  href="/dashboard"
                  className="inline-block mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  View All Doctors
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {recommendations.map((rec, index) => (
                  <div
                    key={rec.doctor._id}
                    className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    <div className="flex flex-col md:flex-row">
                      {/* Rank Badge */}
                      <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6 flex items-center justify-center md:w-24">
                        <div className="text-center">
                          <div className="text-3xl font-bold">#{index + 1}</div>
                          <div className="text-xs mt-1">Match</div>
                        </div>
                      </div>

                      {/* Doctor Info */}
                      <div className="flex-1 p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">
                              {rec.doctor.name}
                            </h3>
                            <p className="text-blue-600 font-semibold">
                              {rec.doctor.specialization.join(', ')}
                            </p>
                          </div>
                          <div className={`px-4 py-2 rounded-full font-semibold ${getScoreColor(rec.score)}`}>
                            {Math.round(rec.score)}% {getScoreLabel(rec.score)}
                          </div>
                        </div>

                        {/* Match Reasons */}
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                          <p className="font-semibold text-green-900 mb-2">
                            ✓ Why this doctor is recommended:
                          </p>
                          <ul className="space-y-1">
                            {rec.matchReasons.map((reason, idx) => (
                              <li key={idx} className="text-green-800 text-sm">
                                • {reason}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Doctor Details Grid */}
                        <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
                          <div>
                            <span className="font-semibold">Experience:</span> {rec.doctor.experience} years
                          </div>
                          <div>
                            <span className="font-semibold">Rating:</span> ⭐ {rec.doctor.rating}
                          </div>
                          <div>
                            <span className="font-semibold">Fee:</span> ₹{rec.doctor.consultationFee}
                          </div>
                          <div>
                            <span className="font-semibold">Location:</span> 📍 {rec.doctor.location}
                          </div>
                          <div>
                            <span className="font-semibold">Languages:</span> {rec.doctor.languages.join(', ')}
                          </div>
                          <div>
                            <span className="font-semibold">Department:</span> {rec.doctor.department}
                          </div>
                        </div>

                        {/* Availability */}
                        <div className="bg-gray-50 rounded-lg p-3 mb-4">
                          <p className="text-sm font-semibold text-gray-700 mb-1">
                            Available Days:
                          </p>
                          <p className="text-sm text-gray-600">
                            {rec.doctor.availability.days.join(', ')} | {rec.doctor.availability.hours}
                          </p>
                        </div>

                        <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                          Book Appointment with {rec.doctor.name.split(' ')[1]}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 text-lg">Analyzing your symptoms...</p>
          </div>
        )}
      </main>
    </div>
  );
}