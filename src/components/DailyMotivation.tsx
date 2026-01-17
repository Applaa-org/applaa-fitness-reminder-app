import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motivationalMessages } from '@/lib/api';
import { Quote, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function DailyMotivation() {
  const [currentMessage, setCurrentMessage] = useState(() => {
    const randomIndex = Math.floor(Math.random() * motivationalMessages.length);
    return motivationalMessages[randomIndex];
  });

  const getNewMessage = () => {
    const randomIndex = Math.floor(Math.random() * motivationalMessages.length);
    setCurrentMessage(motivationalMessages[randomIndex]);
  };

  return (
    <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Quote className="w-5 h-5 text-orange-500" />
          <span>Daily Motivation</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p className="text-lg text-gray-700 italic text-center">
            "{currentMessage}"
          </p>
          <div className="flex justify-center">
            <Button
              variant="outline"
              size="sm"
              onClick={getNewMessage}
              className="flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>New Quote</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}