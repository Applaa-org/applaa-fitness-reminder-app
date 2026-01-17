import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Bell, Clock, Calendar, Trash2, Edit } from 'lucide-react';
import { type Reminder } from '@/lib/api';

interface ReminderCardProps {
  reminder: Reminder;
  workoutName?: string;
  onEdit?: (reminder: Reminder) => void;
  onDelete?: (id: number) => void;
  onToggleActive?: (id: number, isActive: boolean) => void;
}

export default function ReminderCard({ reminder, workoutName, onEdit, onDelete, onToggleActive }: ReminderCardProps) {
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl flex items-center space-x-2">
            <Bell className="w-5 h-5 text-orange-500" />
            <span>{workoutName || 'Workout'} Reminder</span>
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Switch
              checked={reminder.is_active}
              onCheckedChange={(checked) => onToggleActive?.(reminder.id, checked)}
            />
            {onEdit && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(reminder)}
                className="h-8 w-8"
              >
                <Edit className="h-4 w-4" />
              </Button>
            )}
            {onDelete && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(reminder.id)}
                className="h-8 w-8 text-red-600 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
        <CardDescription>{reminder.motivational_message}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Clock className="w-4 h-4" />
            <span>Time: {reminder.reminder_time}</span>
          </div>
          
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Calendar className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-600">Days:</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {daysOfWeek.map(day => (
                <Badge
                  key={day}
                  variant={reminder.days_of_week.includes(day.toLowerCase()) ? "default" : "outline"}
                  className="text-xs"
                >
                  {day.slice(0, 3)}
                </Badge>
              ))}
            </div>
          </div>
          
          <Badge variant={reminder.is_active ? "default" : "secondary"} className="text-xs">
            {reminder.is_active ? 'Active' : 'Inactive'}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}