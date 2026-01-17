import { useState, useEffect } from 'react';
import { getWorkouts, createWorkout, updateWorkout, deleteWorkout, type Workout } from '@/lib/api';

export function useWorkouts() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadWorkouts();
  }, []);

  async function loadWorkouts() {
    try {
      setLoading(true);
      setError(null);
      const data = await getWorkouts();
      setWorkouts(data);
    } catch (err: any) {
      console.error('Failed to load workouts:', err);
      setError(err.message || 'Failed to load workouts');
    } finally {
      setLoading(false);
    }
  }

  async function addWorkout(workout: Omit<Workout, 'id' | 'created_at'>) {
    try {
      const newWorkout = await createWorkout(workout);
      setWorkouts([newWorkout, ...workouts]);
      return newWorkout;
    } catch (err: any) {
      console.error('Failed to create workout:', err);
      throw err;
    }
  }

  async function editWorkout(id: number, updates: Partial<Workout>) {
    try {
      const updated = await updateWorkout(id, updates);
      setWorkouts(workouts.map(w => w.id === id ? updated : w));
      return updated;
    } catch (err: any) {
      console.error('Failed to update workout:', err);
      throw err;
    }
  }

  async function removeWorkout(id: number) {
    try {
      await deleteWorkout(id);
      setWorkouts(workouts.filter(w => w.id !== id));
    } catch (err: any) {
      console.error('Failed to delete workout:', err);
      throw err;
    }
  }

  return { 
    workouts, 
    loading, 
    error, 
    addWorkout, 
    editWorkout, 
    removeWorkout, 
    refresh: loadWorkouts 
  };
}