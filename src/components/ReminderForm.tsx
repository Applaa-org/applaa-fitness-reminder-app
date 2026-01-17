import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { motivationalMessages } from '@/lib/api';
import { type Workout } from '@/lib/api';

interface ReminderFormProps {
  workouts: Workout[];
  onSubmit: (reminder: any) => void;
  onCancel: () => void;
}

export default function ReminderForm({ workouts, onSubmit, onCancel }: ReminderFormProps) {
  const [formData, setFormData] = useState({
    workout_id: '',
    reminder_time: '09:00',
    days_of_week: ['monday', 'wednesday', 'friday'],
    is_active: true,
    motivational_message: motivationalMessages[0],
  });

  const daysOfWeek = [
    { value: 'monday', label: 'Monday' },
    { value: 'tuesday', label: 'Tuesday' },
    { value: 'wednesday', label: 'Wednesday' },
    { value: 'thursday', label: 'Thursday' },
    { value: 'friday', label: 'Friday' },
    { value: 'saturday', label: 'Saturday' },
    { value: 'sunday', label: 'Sunday' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.workout_id) {
      alert('Please select a workout');
      return;
    }
    onSubmit(formData);
  };

  const toggleDay = (day: string) => {
    const days = formData.days_of_week.includes(day)
      ? formData.days_of_week.filter(d => d !== day)
      : [...formData.days_of_week, day];
    setFormData({ ...formData, days_of_week: days });
  };

  const getRandomMessage = () => {
    const randomIndex = Math.floor(Math.random() * motivationalMessages.length);
    setFormData({ ...formData, motivational_message: motivationalMessages[randomIndex] });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="workout_id">Select Workout</Label>
        <Select value={formData.workout_id} onValueChange={(value) => setFormData({ ...formData, workout_id: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Choose a workout" />
          </SelectTrigger>
          <SelectContent>
            {workouts.map(workout => (
              <SelectItem key={workout.id} value={workout.id.toString()}>
                {workout.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="reminder_time">Reminder Time</Label>
        <Input
          id="reminder_time"
          type="time"
          value={formData.reminder_time}
          onChange={(e) => setFormData({ ...formData, reminder_time: e.target.value })}
          required
        />
      </div>

      <div>
        <Label>Days of the Week</Label>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {daysOfWeek.map(day => (
            <div key={day.value} className="flex items-center space-x-2">
              <Checkbox
                id={day.value}
                checked={formData.days_of_week.includes(day.value)}
                onCheckedChange={() => toggleDay(day.value)}
              />
              <Label htmlFor={day.value} className="text-sm">{day.label}</Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Label htmlFor="motivational_message">Motivational Message</Label>
        <div className="space-y-2">
          <Textarea
            id="motivational_message"
            value={formData.motivational_message}
            onChange={(e) => setFormData({ ...formData, motivational_message: e.target.value })}
            rows={3}
            required
          />
          <Button type="button" variant="outline" size="sm" onClick={getRandomMessage}>
            Get Random Message
          </Button>
        </div>
      </div>

      <div className="flex space-x-2">
        <Button type="submit" className="flex-1">
          Create Reminder
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
      </div>
    </form>
  );
}