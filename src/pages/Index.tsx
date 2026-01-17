import { useState } from 'react';
import { useWorkouts } from '@/hooks/useWorkouts';
import { useReminders } from '@/hooks/useReminders';
import Header from '@/components/Header';
import WorkoutCard from '@/components/WorkoutCard';
import WorkoutForm from '@/components/WorkoutForm';
import DailyMotivation from '@/components/DailyMotivation';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Plus, Dumbbell, Bell, Flame } from 'lucide-react';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { showSuccess, showError } from '@/utils/toast';

export default function Index() {
  const { workouts, loading, error, addWorkout, editWorkout, removeWorkout } = useWorkouts();
  const { reminders } = useReminders();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState<any>(null);

  const handleCreateWorkout = async (workoutData: any) => {
    try {
      await addWorkout(workoutData);
      setIsFormOpen(false);
      showSuccess('Workout created successfully!');
    } catch (err) {
      showError('Failed to create workout');
    }
  };

  const handleEditWorkout = async (workoutData: any) => {
    try {
      await editWorkout(editingWorkout.id, workoutData);
      setEditingWorkout(null);
      showSuccess('Workout updated successfully!');
    } catch (err) {
      showError('Failed to update workout');
    }
  };

  const handleDeleteWorkout = async (id: number) => {
    if (confirm('Are you sure you want to delete this workout?')) {
      try {
        await removeWorkout(id);
        showSuccess('Workout deleted successfully!');
      } catch (err) {
        showError('Failed to delete workout');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <Dumbbell className="w-12 h-12 text-orange-500 mx-auto mb-4 animate-pulse" />
              <p className="text-gray-600">Loading workouts...</p>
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
        {/* Daily Motivation Section */}
        <div className="mb-8">
          <DailyMotivation />
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <Dumbbell className="w-8 h-8 text-orange-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{workouts.length}</h3>
            <p className="text-gray-600">Total Workouts</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <Bell className="w-8 h-8 text-orange-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{reminders.filter(r => r.is_active).length}</h3>
            <p className="text-gray-600">Active Reminders</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <Flame className="w-8 h-8 text-orange-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">
              {workouts.reduce((sum, w) => sum + w.calories_burned, 0)}
            </h3>
            <p className="text-gray-600">Total Calories</p>
          </div>
               </div>

        {/* Workouts Section */}
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800">Your Workouts</h2>
          <Button onClick={() => setIsFormOpen(true)} className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Add Workout</span>
          </Button>
        </div>

        {workouts.length === 0 ? (
          <div className="text-center py-12">
            <Dumbbell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No workouts yet</h3>
            <p className="text-gray-500 mb-4">Start by creating your first workout!</p>
            <Button onClick={() => setIsFormOpen(true)}>
              Create Your First Workout
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workouts.map(workout => (
              <WorkoutCard
                key={workout.id}
                workout={workout}
                onEdit={setEditingWorkout}
                onDelete={handleDeleteWorkout}
              />
            ))}
          </div>
        )}
      </div>

      {/* Create Workout Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Workout</DialogTitle>
          </DialogHeader>
          <WorkoutForm
            onSubmit={handleCreateWorkout}
            onCancel={() => setIsFormOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Workout Dialog */}
      <Dialog open={!!editingWorkout} onOpenChange={() => setEditingWorkout(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Workout</DialogTitle>
          </DialogHeader>
          <WorkoutForm
            workout={editingWorkout}
            onSubmit={handleEditWorkout}
            onCancel={() => setEditingWorkout(null)}
          />
        </DialogContent>
      </Dialog>

      <MadeWithApplaa />
    </div>
  );
}