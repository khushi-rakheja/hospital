export const symptomToSpecialization: Record<string, string[]> = {
  // Cardiology
  'chest pain': ['Cardiologist', 'Internal Medicine'],
  'heart': ['Cardiologist'],
  'palpitations': ['Cardiologist'],
  'high blood pressure': ['Cardiologist', 'Internal Medicine'],
  'breathing difficulty': ['Cardiologist', 'Pulmonologist'],
  'shortness of breath': ['Cardiologist', 'Pulmonologist'],

  // General Physician
  'fever': ['General Physician', 'Internal Medicine'],
  'cold': ['General Physician'],
  'cough': ['General Physician', 'Pulmonologist'],
  'fatigue': ['General Physician', 'Internal Medicine'],
  'weakness': ['General Physician', 'Internal Medicine'],
  'body pain': ['General Physician', 'Orthopedic Surgeon'],
  'headache': ['General Physician', 'Neurologist'],

  // Dermatology
  'skin': ['Dermatologist'],
  'rash': ['Dermatologist'],
  'acne': ['Dermatologist'],
  'itching': ['Dermatologist'],
  'hair loss': ['Dermatologist'],
  'skin infection': ['Dermatologist'],

  // Orthopedics
  'joint pain': ['Orthopedic Surgeon'],
  'bone': ['Orthopedic Surgeon'],
  'fracture': ['Orthopedic Surgeon'],
  'back pain': ['Orthopedic Surgeon'],
  'knee pain': ['Orthopedic Surgeon'],
  'arthritis': ['Orthopedic Surgeon'],
  'sports injury': ['Orthopedic Surgeon', 'Sports Medicine'],

  // Pediatrics
  'child': ['Pediatrician', 'Child Specialist'],
  'baby': ['Pediatrician', 'Child Specialist'],
  'infant': ['Pediatrician', 'Child Specialist'],
  'vaccination': ['Pediatrician', 'Child Specialist'],

  // Neurology
  'migraine': ['Neurologist'],
  'seizure': ['Neurologist'],
  'stroke': ['Neurologist'],
  'numbness': ['Neurologist'],
  'dizziness': ['Neurologist', 'General Physician'],
  'memory loss': ['Neurologist'],

  // Gynecology
  'pregnancy': ['Gynecologist', 'Obstetrician'],
  'menstrual': ['Gynecologist'],
  'pcos': ['Gynecologist'],
  'delivery': ['Gynecologist', 'Obstetrician'],

  // Psychiatry
  'depression': ['Psychiatrist', 'Mental Health Specialist'],
  'anxiety': ['Psychiatrist', 'Mental Health Specialist'],
  'stress': ['Psychiatrist', 'Mental Health Specialist'],
  'insomnia': ['Psychiatrist', 'Neurologist'],
  'panic': ['Psychiatrist', 'Mental Health Specialist'],
  'mental health': ['Psychiatrist', 'Mental Health Specialist'],

  // Gastroenterology
  'stomach': ['Gastroenterologist', 'General Physician'],
  'digestion': ['Gastroenterologist'],
  'acidity': ['Gastroenterologist', 'General Physician'],
  'constipation': ['Gastroenterologist', 'General Physician'],
  'diarrhea': ['Gastroenterologist', 'General Physician'],

  // ENT
  'ear': ['ENT Specialist'],
  'nose': ['ENT Specialist'],
  'throat': ['ENT Specialist'],
  'hearing': ['ENT Specialist'],
  'sinus': ['ENT Specialist'],

  // Ophthalmology
  'eye': ['Ophthalmologist'],
  'vision': ['Ophthalmologist'],
  'glasses': ['Ophthalmologist'],

  // Dentistry
  'tooth': ['Dentist'],
  'teeth': ['Dentist'],
  'dental': ['Dentist'],
  'gum': ['Dentist'],
};

export const emergencyKeywords = [
  'severe',
  'acute',
  'emergency',
  'sudden',
  'intense',
  'unbearable',
  'critical',
];