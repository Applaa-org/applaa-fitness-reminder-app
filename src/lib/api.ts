const API_URL = 'https://haix.ai/api';

// Generate unique table name to avoid conflicts
const randomString = Math.random().toString(36).substring(2, 10);
const WORKOUTS_TABLE = `workouts_${randomString}`;
const REMINDERS_TABLE = `reminders_${randomString}`;

export interface Workout {
  id: number;
  name: string;
  description: string;
  duration: number; // in minutes
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: 'cardio' | 'strength' | 'flexibility' | 'balance';
  calories_burned: number;
  equipment_needed: string[];
  instructions: string[];
  created_at: string;
}

export interface Reminder {
  id: number;
  workout_id: number;
  reminder_time: string; // HH:MM format
  days_of_week: string[]; // ['monday', 'tuesday', etc.]
  is_active: boolean;
  motivational_message: string;
  created_at: string;
}

// Workouts API
export async function getWorkouts(): Promise<Workout[]> {
  const response = await fetch(`${API_URL}/${WORKOUTS_TABLE}`);
  if (!response.ok) throw new Error('Failed to fetch workouts');
  return response.json();
}

export async function createWorkout(workout: Omit<Workout, 'id' | 'created_at'>): Promise<Workout> {
  const response = await fetch(`${API_URL}/${WORKOUTS_TABLE}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(workout),
  });
  if (!response.ok) throw new Error('Failed to create workout');
  return response.json();
}

export async function updateWorkout(id: number, updates: Partial<Workout>): Promise<Workout> {
  const response = await fetch(`${API_URL}/${WORKOUTS_TABLE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  if (!response.ok) throw new Error('Failed to update workout');
  return response.json();
}

export async function deleteWorkout(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${WORKOUTS_TABLE}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete workout');
}

// Reminders API
export async function getReminders(): Promise<Reminder[]> {
  const response = await fetch(`${API_URL}/${REMINDERS_TABLE}`);
  if (!response.ok) throw new Error('Failed to fetch reminders');
  return response.json();
}

export async function createReminder(reminder: Omit<Reminder, 'id' | 'created_at'>): Promise<Reminder> {
  const response = await fetch(`${API_URL}/${REMINDERS_TABLE}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(reminder),
  });
  if (!response.ok) throw new Error('Failed to create reminder');
  return response.json();
}

export async function updateReminder(id: number, updates: Partial<Reminder>): Promise<Reminder> {
  const response = await fetch(`${API_URL}/${REMINDERS_TABLE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  if (!response.ok) throw new Error('Failed to update reminder');
  return response.json();
}

export async function deleteReminder(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${REMINDERS_TABLE}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete reminder');
}

// Motivational messages
export const motivationalMessages = [
  "You've got this! Every workout brings you closer to your goals.",
  "Your body can do it. It's your mind you need to convince.",
  "The only bad workout is the one that didn't happen.",
  "Sweat is just fat crying. Make it weep!",
  "You're stronger than you think. Prove it today!",
  "Every rep counts. Every drop of sweat matters.",
  "Your future self will thank you for what you do today.",
  "Pain is temporary, but pride is forever.",
  "The body achieves what the mind believes.",
  "Success starts with self-discipline.",
  "Don't wish for it, work for it!",
  "You're not just building muscle, you're building character.",
  "Consistency is key. Keep pushing forward!",
  "Your only limit is you. Break through it!",
  "Transform your body, transform your life."
];