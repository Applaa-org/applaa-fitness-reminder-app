import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { type Workout } from '@/lib/api';

interface WorkoutFormProps {
  workout?: Workout;
  onSubmit: (workout: Omit<Workout, 'id' | 'created_at'>) => void;
  onCancel: () => void;
}

export default function WorkoutForm({ workout, onSubmit, onCancel }: WorkoutFormProps) {
  const [formData, setFormData] = useState({
    name: workout?.name || '',
    description: workout?.description || '',
    duration: workout?.duration || 30,
    difficulty: workout?.difficulty || 'beginner',
    category: workout?.category || 'cardio',
    calories_burned: workout?.calories_burned || 200,
    equipment_needed: workout?.equipment_needed?.join(', ') || '',
    instructions: workout?.instructions?.join('\n') || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      duration: Number(formData.duration),
      calories_burned: Number(formData.calories_burned),
      equipment_needed: formData.equipment_needed.split(',').map(item => item.trim()).filter(Boolean),
      instructions: formData.instructions.split('\n').filter(Boolean),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Workout Name</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="duration">Duration (minutes)</Label>
          <Input
            id="duration"
            type="number"
            min="1"
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) })}
            required
          />
        </div>

        <div>
          <Label htmlFor="calories_burned">Calories Burned</Label>
          <Input
            id="calories_burned"
            type="number"
            min="1"
            value={formData.calories_burned}
            onChange={(e) => setFormData({ ...formData, calories_burned: Number(e.target.value) })}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="difficulty">Difficulty</Label>
          <Select value={formData.difficulty} onValueChange={(value) => setFormData({ ...formData, difficulty: value as any })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="category">Category</Label>
          <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value as any })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cardio">Cardio</SelectItem>
              <SelectItem value="strength">Strength</SelectItem>
              <SelectItem value="flexibility">Flexibility</SelectItem>
              <SelectItem value="balance">Balance</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="equipment_needed">Equipment Needed (comma-separated)</Label>
        <Input
          id="equipment_needed"
          value={formData.equipment_needed}
          onChange={(e) => setFormData({ ...formData, equipment_needed: e.target.value })}
          placeholder="e.g., dumbbells, yoga mat, resistance bands"
        />
      </div>

      <div>
        <Label htmlFor="instructions">Instructions (one per line)</Label>
        <Textarea
          id="instructions"
          value={formData.instructions}
          onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
          placeholder="Enter each instruction on a new line"
          rows={6}
        />
      </div>

      <div className="flex space-x-2">
        <Button type="submit" className="flex-1">
          {workout ? 'Update Workout' : 'Create Workout'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
      </div>
    </form>
  );
}