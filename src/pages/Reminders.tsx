import { useState } from 'react';
import { useWorkouts } from '@/hooks/useWorkouts';
import { useReminders } from '@/hooks/useReminders';
import Header from '@/components/Header';
import ReminderCard from '@/components/ReminderCard';
import ReminderForm from '@/components/ReminderForm';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Plus, Bell } from 'lucide-react';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { showSuccess, showError } from '@/utils/toast';

export default function Reminders() {
  const { workouts } = useWorkouts();
  const { reminders, loading, error, addReminder, editReminder, removeReminder } = useReminders();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingReminder, setEditingReminder] = useState<any>(null);

  const handleCreateReminder = async (reminderData: any) => {
    try {
      await addReminder(reminderData);
      setIsFormOpen(false);
      showSuccess('Reminder created successfully!');
    } catch (err) {
      showError('Failed to create reminder');
    }
  };

  const handleEditReminder = async (reminderData: any) => {
    try {
      await editReminder(editingReminder.id, reminderData);
      setEditingReminder(null);
      showSuccess('Reminder updated successfully!');
    } catch (err) {
      showError('Failed to update reminder');
    }
  };

  const handleDeleteReminder = async (id: number) => {
    if (confirm('Are you sure you want to delete this reminder?')) {
      try {
        await removeReminder(id);
        showSuccess('Reminder deleted successfully!');
      } catch (err) {
        showError('Failed to delete reminder');
      }
    }
  };

  const handleToggleActive = async (id: number, isActive: boolean) => {
    try {
      await editReminder(id, { is_active: isActive });
      showSuccess(`Reminder ${isActive ? 'activated' : 'deactivated'}!`);
    } catch (err) {
      showError('Failed to update reminder status');
    }
  };

  const getWorkoutName = (workoutId: number) => {
    const workout = workouts.find(w => w.id === workoutId);
    return workout?.name || 'Unknown Workout';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <Bell className="w-12 h-12 text-orange-500 mx-auto mb-4 animate-pulse" />
              <p className="text-gray-600">Loading reminders...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-red-600">
            <p>Error: {error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800">Workout Reminders</h2>
          <Button onClick={() => setIsFormOpen(true)} className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Add Reminder</span>
          </Button>
        </div>

        {workouts.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No workouts available</h3>
            <p className="text-gray-500 mb-4">Create some workouts first to set up reminders!</p>
            <Button onClick={() => window.location.href = '/'}>
              Go to Workouts
            </Button>
          </div>
        ) : reminders.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No reminders yet</h3>
            <p className="text-gray-500 mb-4">Set up your first workout reminder!</p>
            <Button onClick={() => setIsFormOpen(true)}>
              Create Your First Reminder
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reminders.map(reminder => (
              <ReminderCard
                key={reminder.id}
                reminder={reminder}
                workoutName={getWorkoutName(reminder.workout_id)}
                onEdit={setEditingReminder}
                onDelete={handleDeleteReminder}
                onToggleActive={handleToggleActive}
              />
            ))}
          </div>
        )}
      </div>

      {/* Create Reminder Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Reminder</DialogTitle>
          </DialogHeader>
          <ReminderForm
            workouts={workouts}
            onSubmit={handleCreateReminder}
            onCancel={() => setIsFormOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Reminder Dialog */}
      <Dialog open={!!editingReminder} onOpenChange={() => setEditingReminder(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Reminder</DialogTitle>
          </DialogHeader>
          <ReminderForm
            workouts={workouts}
            onSubmit={handleEditReminder}
            onCancel={() => setEditingReminder(null)}
          />
        </DialogContent>
      </Dialog>

      <MadeWithApplaa />
    </div>
  );
}