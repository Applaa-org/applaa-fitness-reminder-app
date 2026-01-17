import { Link } from '@tanstack/react-router';
import { Dumbbell, Calendar, Bell, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl shadow-lg border-b border-gray-200/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
              <Dumbbell className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
              FitTracker
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              <Dumbbell className="w-4 h-4" />
              <span>Workouts</span>
            </Link>
            <Link 
              to="/reminders" 
              className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              <Bell className="w-4 h-4" />
              <span>Reminders</span>
            </Link>
            <Link 
              to="/schedule" 
              className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule</span>
            </Link>
            <Link 
              to="/profile" 
              className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors font-medium"
            >
              <User className="w-4 h-4" />
              <span>Profile</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}