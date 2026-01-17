import { useState, useEffect } from 'react';
import { getReminders, createReminder, updateReminder, deleteReminder, type Reminder } from '@/lib/api';

export function useReminders() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadReminders();
  }, []);

  async function loadReminders() {
    try {
      setLoading(true);
      setError(null);
      const data = await getReminders();
      setReminders(data);
    } catch (err: any) {
      console.error('Failed to load reminders:', err);
      setError(err.message || 'Failed to load reminders');
    } finally {
      setLoading(false);
    }
  }

  async function addReminder(reminder: Omit<Reminder, 'id' | 'created_at'>) {
    try {
      const newReminder = await createReminder(reminder);
      setReminders([newReminder, ...reminders]);
      return newReminder;
    } catch (err: any) {
      console.error('Failed to create reminder:', err);
      throw err;
    }
  }

  async function editReminder(id: number, updates: Partial<Reminder>) {
    try {
      const updated = await updateReminder(id, updates);
      setReminders(reminders.map(r => r.id === id ? updated : r));
      return updated;
    } catch (err: any) {
      console.error('Failed to update reminder:', err);
      throw err;
    }
  }

  async function removeReminder(id: number) {
    try {
      await deleteReminder(id);
      setReminders(reminders.filter(r => r.id !== id));
    } catch (err: any) {
      console.error('Failed to delete reminder:', err);
      throw err;
    }
  }

  return { 
    reminders, 
    loading, 
    error, 
    addReminder, 
    editReminder, 
    removeReminder, 
    refresh: loadReminders 
  };
}