import { symptomToSpecialization, emergencyKeywords } from './symptomMapping';
import { IDoctor } from '../models/doctor';

interface RecommendationScore {
  doctor: IDoctor;
  score: number;
  matchReasons: string[];
}

export function getRecommendedDoctors(
  symptoms: string,
  doctors: IDoctor[],
  preferredLocation?: string
): RecommendationScore[] {
  const symptomsLower = symptoms.toLowerCase();
  const scores: RecommendationScore[] = [];

  // Check for emergency keywords
  const isEmergency = emergencyKeywords.some(keyword => 
    symptomsLower.includes(keyword)
  );

  doctors.forEach(doctor => {
    let score = 0;
    const matchReasons: string[] = [];

    // 1. Specialization Match (40 points max)
    let specializationMatch = 0;
    Object.entries(symptomToSpecialization).forEach(([symptom, specializations]) => {
      if (symptomsLower.includes(symptom)) {
        const matches = doctor.specialization.filter(spec => 
          specializations.includes(spec)
        );
        if (matches.length > 0) {
          specializationMatch += 20;
          matchReasons.push(`Specializes in ${matches.join(', ')}`);
        }
      }
    });
    score += Math.min(specializationMatch, 40);

    // 2. Doctor Rating (30 points max)
    const ratingScore = (doctor.rating / 5) * 30;
    score += ratingScore;
    if (doctor.rating >= 4.5) {
      matchReasons.push(`Highly rated (${doctor.rating}⭐)`);
    }

    // 3. Experience (20 points max)
    const experienceScore = Math.min((doctor.experience / 20) * 20, 20);
    score += experienceScore;
    if (doctor.experience >= 10) {
      matchReasons.push(`${doctor.experience} years experience`);
    }

    // 4. Location Match (10 points)
    if (preferredLocation && 
        doctor.location.toLowerCase().includes(preferredLocation.toLowerCase())) {
      score += 10;
      matchReasons.push(`Available in ${doctor.location}`);
    }

    // Bonus for emergency cases - prioritize availability
    if (isEmergency) {
      if (doctor.availability.days.length >= 5) {
        score += 5;
        matchReasons.push('Available most days');
      }
    }

    // Only include doctors with some relevance
    if (score > 10 || specializationMatch > 0) {
      scores.push({
        doctor,
        score,
        matchReasons
      });
    }
  });

  // Sort by score (highest first)
  scores.sort((a, b) => b.score - a.score);

  // Return top 5 recommendations
  return scores.slice(0, 5);
}

export function extractSpecializationsFromSymptoms(symptoms: string): string[] {
  const symptomsLower = symptoms.toLowerCase();
  const specializations = new Set<string>();

  Object.entries(symptomToSpecialization).forEach(([symptom, specs]) => {
    if (symptomsLower.includes(symptom)) {
      specs.forEach(spec => specializations.add(spec));
    }
  });

  return Array.from(specializations);
}