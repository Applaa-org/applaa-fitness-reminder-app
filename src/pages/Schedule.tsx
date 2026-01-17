import { useWorkouts } from '@/hooks/useWorkouts';
import { useReminders } from '@/hooks/useReminders';
import Header from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Dumbbell, Calendar } from 'lucide-react';
import { MadeWithApplaa } from '@/components/made-with-applaa';

export default function Schedule() {
  const { workouts } = useWorkouts();
  const { reminders } = useReminders();

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  const getWorkoutName = (workoutId: number) => {
    const workout = workouts.find(w => w.id === workoutId);
    return workout?.name || 'Unknown Workout';
  };

  const getWorkoutDetails = (workoutId: number) => {
    const workout = workouts.find(w => w.id === workoutId);
    return workout;
  };

  const getRemindersForDay = (day: string) => {
    return reminders.filter(reminder => 
      reminder.is_active && reminder.days_of_week.includes(day.toLowerCase())
    );
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Weekly Schedule</h2>
          <p className="text-gray-600">Your workout reminders for the week</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
          {daysOfWeek.map(day => {
            const dayReminders = getRemindersForDay(day);
            const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
            const isToday = day === today;

            return (
              <Card key={day} className={`${isToday ? 'ring-2 ring-orange-500' : ''}`}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg text-center">
                    {day.slice(0, 3)}
                    {isToday && <Badge variant="default" className="ml-2 text-xs">Today</Badge>}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {dayReminders.length === 0 ? (
                    <div className="text-center text-gray-500 text-sm py-4">
                      <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p>No workouts</p>
                    </div>
                  ) : (
                    dayReminders.map(reminder => {
                      const workout = getWorkoutDetails(reminder.workout_id);
                      return (
                        <Card key={reminder.id} className="bg-orange-50 border-orange-200">
                          <CardContent className="p-3">
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <Clock className="w-4 h-4 text-orange-500" />
                                <span className="text-sm font-medium">
                                  {formatTime(reminder.reminder_time)}
                                </span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Dumbbell className="w-4 h-4 text-orange-500" />
                                <span className="text-sm font-medium">
                                  {workout?.name || 'Unknown Workout'}
                                </span>
                              </div>
                              {workout && (
                                <div className="flex items-center space-x-1 text-xs text-gray-600">
                                  <span>{workout.duration}min</span>
                                  <span>•</span>
                                  <span>{workout.calories_burned}cal</span>
                                </div>
                              )}
                              <p className="text-xs text-gray-600 italic">
                                "{reminder.motivational_message}"
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Weekly Summary */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-orange-500" />
                <span>Weekly Summary</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-800">
                    {reminders.filter(r => r.is_active).length}
                  </h3>
                  <p className="text-gray-600">Active Reminders</p>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-800">
                    {reminders.reduce((total, reminder) => {
                      const workout = getWorkoutDetails(reminder.workout_id);
                      return total + (workout?.duration || 0);
                    }, 0)}
                  </h3>
                  <p className="text-gray-600">Total Minutes</p>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-800">
                    {reminders.reduce((total, reminder) => {
                      const workout = getWorkoutDetails(reminder.workout_id);
                      return total + (workout?.calories_burned || 0);
                    }, 0)}
                  </h3>
                  <p className="text-gray-600">Total Calories</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <MadeWithApplaa />
    </div>
  );
}