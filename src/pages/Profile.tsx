import Header from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Calendar, Target, Flame, Clock, Award, Dumbbell } from 'lucide-react';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { useWorkouts } from '@/hooks/useWorkouts';
import { useReminders } from '@/hooks/useReminders';

export default function Profile() {
  const { workouts } = useWorkouts();
  const { reminders } = useReminders();

  const totalWorkouts = workouts.length;
  const activeReminders = reminders.filter(r => r.is_active).length;
  const totalCalories = workouts.reduce((sum, w) => sum + w.calories_burned, 0);
  const totalMinutes = workouts.reduce((sum, w) => sum + w.duration, 0);

  const achievements = [
    { name: 'First Workout', description: 'Created your first workout', icon: Award, unlocked: totalWorkouts >= 1 },
    { name: 'Reminder Master', description: 'Set up 5+ reminders', icon: Clock, unlocked: activeReminders >= 5 },
    { name: 'Calorie Crusher', description: 'Burned 1000+ calories', icon: Flame, unlocked: totalCalories >= 1000 },
    { name: 'Time Keeper', description: 'Logged 100+ minutes', icon: Target, unlocked: totalMinutes >= 100 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <div className="text-center mb-8">
            <Avatar className="w-24 h-24 mx-auto mb-4">
              <AvatarImage src="https://picsum.photos/200/200?random=user" alt="User" />
              <AvatarFallback className="bg-orange-500 text-white text-2xl">
                <User className="w-12 h-12" />
              </AvatarFallback>
            </Avatar>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Fitness Enthusiast</h1>
            <p className="text-gray-600">Staying fit, one workout at a time</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6 text-center">
                <User className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-gray-800">{totalWorkouts}</h3>
                <p className="text-gray-600">Total Workouts</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-gray-800">{activeReminders}</h3>
                <p className="text-gray-600">Active Reminders</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Flame className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-gray-800">{totalCalories}</h3>
                <p className="text-gray-600">Total Calories</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Target className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-gray-800">{totalMinutes}</h3>
                <p className="text-gray-600">Total Minutes</p>
              </CardContent>
            </Card>
          </div>

          {/* Achievements */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-orange-500" />
                <span>Achievements</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-4 p-4 rounded-lg border ${
                      achievement.unlocked
                        ? 'bg-orange-50 border-orange-200'
                        : 'bg-gray-50 border-gray-200 opacity-60'
                    }`}
                  >
                    <achievement.icon
                      className={`w-8 h-8 ${
                        achievement.unlocked ? 'text-orange-500' : 'text-gray-400'
                      }`}
                    />
                    <div className="flex-1">
                      <h4 className={`font-semibold ${
                        achievement.unlocked ? 'text-gray-800' : 'text-gray-500'
                      }`}>
                        {achievement.name}
                      </h4>
                      <p className={`text-sm ${
                        achievement.unlocked ? 'text-gray-600' : 'text-gray-400'
                      }`}>
                        {achievement.description}
                      </p>
                    </div>
                    {achievement.unlocked && (
                      <Badge variant="default" className="bg-green-500">
                        Unlocked
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-orange-500" />
                <span>Recent Activity</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {workouts.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No recent activity. Start by creating your first workout!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {workouts.slice(0, 5).map(workout => (
                    <div key={workout.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Dumbbell className="w-5 h-5 text-orange-500" />
                        <div>
                          <h4 className="font-medium text-gray-800">{workout.name}</h4>
                          <p className="text-sm text-gray-600">
                            {workout.duration} minutes • {workout.calories_burned} calories
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline">{workout.category}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <MadeWithApplaa />
    </div>
  );
}