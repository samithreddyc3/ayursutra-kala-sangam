import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Heart, ArrowLeft, Calendar as CalendarIcon, Clock, User, Mail, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const timeSlots = [
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
  "04:00 PM - 05:00 PM",
];

const ScheduleDemo = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Demo Request Submitted!",
      description: "Our team will get in touch with you shortly to confirm your appointment.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-subtle flex flex-col items-center justify-center p-4 relative">
      <Button variant="ghost" size="icon" className="absolute top-4 left-4 h-9 w-9" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
      </Button>
      <div className="w-full max-w-4xl space-y-8">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-3">
            <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center shadow-lg">
              <Heart className="w-7 h-7 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Schedule Your AyurSutra Demo</h1>
          </div>
          <p className="text-muted-foreground">
            Book a personalized session to see how AyurSutra can transform your practice.
          </p>
        </div>

        <Card className="border-border/50 shadow-xl">
          <CardHeader>
            <CardTitle>Appointment Details</CardTitle>
            <CardDescription>
              Please provide your details and preferred time for the demo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Side: Calendar and Time */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="flex items-center space-x-2"><CalendarIcon className="w-4 h-4" /><span>Select a Date</span></Label>
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border"
                    disabled={(d) => d < new Date(new Date().setDate(new Date().getDate() - 1))}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center space-x-2"><Clock className="w-4 h-4" /><span>Select a Time Slot</span></Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a time" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map(slot => (
                        <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Right Side: Patient Info */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center space-x-2"><User className="w-4 h-4" /><span>Full Name</span></Label>
                  <Input id="name" placeholder="Enter your full name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center space-x-2"><Mail className="w-4 h-4" /><span>Email Address</span></Label>
                  <Input id="email" type="email" placeholder="Enter your email" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="history" className="flex items-center space-x-2"><FileText className="w-4 h-4" /><span>Brief Medical History (Optional)</span></Label>
                  <Textarea id="history" placeholder="Please provide a brief overview of your medical history or reason for interest." rows={5} />
                </div>
                <Button type="submit" className="w-full gradient-primary text-primary-foreground hover:opacity-90 shadow-glow">
                  Submit Request
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="text-center">
          <p className="text-sm text-muted-foreground">© 2025 Ministry of Ayush. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default ScheduleDemo;
