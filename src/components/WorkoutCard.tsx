import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Flame, Dumbbell, Trash2, Edit } from 'lucide-react';
import { type Workout } from '@/lib/api';

interface WorkoutCardProps {
  workout: Workout;
  onEdit?: (workout: Workout) => void;
  onDelete?: (id: number) => void;
}

export default function WorkoutCard({ workout, onEdit, onDelete }: WorkoutCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'cardio': return 'bg-blue-100 text-blue-800';
      case 'strength': return 'bg-purple-100 text-purple-800';
      case 'flexibility': return 'bg-pink-100 text-pink-800';
      case 'balance': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl">{workout.name}</CardTitle>
          <div className="flex space-x-2">
            {onEdit && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(workout)}
                className="h-8 w-8"
              >
                <Edit className="h-4 w-4" />
              </Button>
            )}
            {onDelete && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(workout.id)}
                className="h-8 w-8 text-red-600 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
        <CardDescription>{workout.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <Badge className={getDifficultyColor(workout.difficulty)}>
              {workout.difficulty}
            </Badge>
            <Badge className={getCategoryColor(workout.category)}>
              {workout.category}
            </Badge>
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4 text-gray-500" />
              <span>{workout.duration} min</span>
            </div>
            <div className="flex items-center space-x-1">
              <Flame className="w-4 h-4 text-gray-500" />
              <span>{workout.calories_burned} cal</span>
            </div>
            <div className="flex items-center space-x-1">
              <Dumbbell className="w-4 h-4 text-gray-500" />
              <span>{workout.equipment_needed.length} items</span>
            </div>
          </div>

          {workout.equipment_needed.length > 0 && (
            <div>
              <p className="text-sm font-medium text-gray-700 mb-1">Equipment needed:</p>
              <div className="flex flex-wrap gap-1">
                {workout.equipment_needed.map((item, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}