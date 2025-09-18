import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { 
  Heart, LogOut, Bell, ArrowLeft,
  CalendarDays, History, Clock, TrendingUp, CheckCircle, HeartPulse,
  MessageSquare, Star, Send, User as UserIcon, ClipboardList, FileText as FileTextIcon, Leaf
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// --- Mock Data ---

const timeSlots = [
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
  "04:00 PM - 05:00 PM",
];

const previousAppointments = [
    { id: 1, date: '2025-07-15', time: '10:00 AM', practitioner: 'Dr. Sharma', therapy: 'Abhyanga', status: 'Completed' },
    { id: 2, date: '2025-07-08', time: '02:00 PM', practitioner: 'Dr. Patel', therapy: 'Shirodhara', status: 'Completed' },
    { id: 3, date: '2025-06-20', time: '11:00 AM', practitioner: 'Dr. Sharma', therapy: 'Panchakarma Consultation', status: 'Completed' },
    { id: 4, date: '2025-05-12', time: '09:00 AM', practitioner: 'Dr. Verma', therapy: 'Nasya', status: 'Cancelled' },
];

const therapyProgressData = [
  { month: 'Jan', wellnessScore: 65 },
  { month: 'Feb', wellnessScore: 68 },
  { month: 'Mar', wellnessScore: 75 },
  { month: 'Apr', wellnessScore: 72 },
  { month: 'May', wellnessScore: 78 },
  { month: 'Jun', wellnessScore: 82 },
];

const feedbackHistory = [
  { id: 1, date: '2025-07-16', rating: 5, comment: 'Feeling much better after the Abhyanga session. Dr. Sharma was excellent.' },
  { id: 2, date: '2025-07-09', rating: 4, comment: 'The Shirodhara was very relaxing. The clinic environment is peaceful.' },
];

const healthRecords = {
  personalInfo: { name: 'Priya Sharma', age: 34, gender: 'Female', contact: '+91 98765 43210' },
  prakriti: { type: 'Vata-Pitta', description: 'Dominant doshas are Vata and Pitta, indicating a need for grounding and cooling therapies.' },
  consultations: [
    { date: '2025-06-20', practitioner: 'Dr. Sharma', notes: 'Patient reported stress and sleep issues. Recommended Shirodhara and Abhyanga.' },
    { date: '2025-04-10', practitioner: 'Dr. Patel', notes: 'Initial consultation. Assessed Prakriti and discussed wellness goals.' },
  ],
  therapies: [
    { name: 'Abhyanga', frequency: 'Weekly', duration: '4 weeks' },
    { name: 'Shirodhara', frequency: 'Bi-weekly', duration: '2 months' },
  ]
};

const getStatusClasses = (status: string) => {
    switch (status) {
        case 'Completed': return 'bg-success/10 text-success border-success/20';
        case 'Cancelled': return 'bg-destructive/10 text-destructive border-destructive/20';
        default: return 'bg-muted text-muted-foreground';
    }
};

const feedbackFormSchema = z.object({
  rating: z.array(z.number().min(1).max(5)).default([3]),
  comment: z.string().min(10, { message: "Please provide at least 10 characters." }).max(500),
});

// --- Dashboard Components ---

const AppointmentScheduler = () => {
    const [date, setDate] = useState<Date | undefined>(new Date());
    const [selectedTime, setSelectedTime] = useState<string>('');
    const { toast } = useToast();

    const handleBookingSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!date || !selectedTime) {
          toast({
            title: "Incomplete Selection",
            description: "Please select both a date and a time slot.",
            variant: "destructive",
          });
          return;
        }
        toast({
          title: "Appointment Booked!",
          description: `Your appointment is scheduled for ${date.toLocaleDateString()} at ${selectedTime}.`,
        });
        setSelectedTime('');
    };

    return (
        <Card>
          <CardHeader>
            <CardTitle>Schedule a New Appointment</CardTitle>
            <CardDescription>Choose a date and time that works for you.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleBookingSubmit} className="grid md:grid-cols-2 gap-8 items-start">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label className="flex items-center space-x-2"><CalendarDays className="w-4 h-4" /><span>Select a Date</span></Label>
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            className="rounded-md border p-0"
                            disabled={(d) => d < new Date(new Date().setDate(new Date().getDate() - 1))}
                        />
                    </div>
                </div>
                <div className="space-y-6">
                    <div className="space-y-2">
                        <Label className="flex items-center space-x-2"><Clock className="w-4 h-4" /><span>Select a Time Slot</span></Label>
                        <Select required value={selectedTime} onValueChange={setSelectedTime}>
                            <SelectTrigger>
                                <SelectValue placeholder="Choose an available time" />
                            </SelectTrigger>
                            <SelectContent>
                            {timeSlots.map(slot => (
                                <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <Button type="submit" className="w-full gradient-primary text-primary-foreground hover:opacity-90 shadow-glow">
                        Book Appointment
                    </Button>
                </div>
            </form>
          </CardContent>
        </Card>
    );
};

const AppointmentHistory = () => (
    <Card>
        <CardHeader>
            <CardTitle>Your Appointment History</CardTitle>
            <CardDescription>A record of your past appointments with AyurSutra.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Practitioner</TableHead>
                        <TableHead>Therapy/Service</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {previousAppointments.map((appt) => (
                        <TableRow key={appt.id}>
                            <TableCell className="font-medium">{appt.date}</TableCell>
                            <TableCell>{appt.time}</TableCell>
                            <TableCell>{appt.practitioner}</TableCell>
                            <TableCell>{appt.therapy}</TableCell>
                            <TableCell className="text-right">
                                <Badge variant="outline" className={getStatusClasses(appt.status)}>{appt.status}</Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
);

const TherapyTrackingDashboard = () => (
    <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Current Wellness Score</CardTitle>
                    <HeartPulse className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">82</div>
                    <p className="text-xs text-muted-foreground">+7 from last month</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Therapies Completed</CardTitle>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">32</div>
                    <p className="text-xs text-muted-foreground">+6 this month</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Next Session</CardTitle>
                    <CalendarDays className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">July 28</div>
                    <p className="text-xs text-muted-foreground">Abhyanga with Dr. Sharma</p>
                </CardContent>
            </Card>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Wellness Score Over Time</CardTitle>
                <CardDescription>Your wellness score progress over the last 6 months.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={therapyProgressData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                        <Legend />
                        <Line type="monotone" dataKey="wellnessScore" stroke="hsl(var(--primary))" strokeWidth={2} activeDot={{ r: 8 }} />
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    </div>
);

const FeedbackCareDashboard = () => {
    const { toast } = useToast();
    const form = useForm<z.infer<typeof feedbackFormSchema>>({
        resolver: zodResolver(feedbackFormSchema),
        defaultValues: { rating: [3], comment: "" },
    });

    function onSubmit(data: z.infer<typeof feedbackFormSchema>) {
        toast({
            title: "Feedback Submitted!",
            description: "Thank you for your valuable feedback. It helps us improve your care.",
        });
        form.reset();
    }

    return (
        <div className="grid md:grid-cols-2 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Submit Feedback</CardTitle>
                    <CardDescription>Your feedback helps us personalize your recovery plan.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                control={form.control}
                                name="rating"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="flex items-center space-x-2"><Star className="w-4 h-4" /><span>Overall Satisfaction ({field.value[0]}/5)</span></FormLabel>
                                        <FormControl>
                                            <Slider
                                                min={1}
                                                max={5}
                                                step={1}
                                                value={field.value}
                                                onValueChange={field.onChange}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="comment"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="flex items-center space-x-2"><MessageSquare className="w-4 h-4" /><span>Comments & Suggestions</span></FormLabel>
                                        <FormControl>
                                            <Textarea placeholder="Tell us about your experience..." {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" className="w-full gradient-primary text-primary-foreground">
                                <Send className="w-4 h-4 mr-2" />
                                Submit Feedback
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Recent Feedback</CardTitle>
                    <CardDescription>History of your submitted feedback.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {feedbackHistory.map(fb => (
                            <div key={fb.id} className="p-4 border rounded-lg bg-muted/30">
                                <div className="flex justify-between items-center mb-2">
                                    <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className={`w-4 h-4 ${i < fb.rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`}/>
                                        ))}
                                    </div>
                                    <span className="text-xs text-muted-foreground">{fb.date}</span>
                                </div>
                                <p className="text-sm text-foreground">{fb.comment}</p>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

const DigitalHealthRecordsDashboard = () => (
    <Card>
        <CardHeader>
            <CardTitle>Digital Health Records</CardTitle>
            <CardDescription>A secure and accessible overview of your health information.</CardDescription>
        </CardHeader>
        <CardContent>
            <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                    <AccordionTrigger><UserIcon className="w-4 h-4 mr-2" />Personal Information</AccordionTrigger>
                    <AccordionContent className="space-y-2 pl-6">
                        <p><strong>Name:</strong> {healthRecords.personalInfo.name}</p>
                        <p><strong>Age:</strong> {healthRecords.personalInfo.age}</p>
                        <p><strong>Gender:</strong> {healthRecords.personalInfo.gender}</p>
                        <p><strong>Contact:</strong> {healthRecords.personalInfo.contact}</p>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                    <AccordionTrigger><ClipboardList className="w-4 h-4 mr-2" />Prakriti Assessment</AccordionTrigger>
                    <AccordionContent className="space-y-2 pl-6">
                        <p><strong>Type:</strong> {healthRecords.prakriti.type}</p>
                        <p><strong>Description:</strong> {healthRecords.prakriti.description}</p>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                    <AccordionTrigger><FileTextIcon className="w-4 h-4 mr-2" />Consultation Notes</AccordionTrigger>
                    <AccordionContent className="space-y-4 pl-6">
                        {healthRecords.consultations.map((note, i) => (
                            <div key={i} className="border-l-2 border-primary pl-4">
                                <p><strong>Date:</strong> {note.date}</p>
                                <p><strong>Practitioner:</strong> {note.practitioner}</p>
                                <p><strong>Notes:</strong> {note.notes}</p>
                            </div>
                        ))}
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                    <AccordionTrigger><Leaf className="w-4 h-4 mr-2" />Prescribed Therapies</AccordionTrigger>
                    <AccordionContent className="pl-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Therapy</TableHead>
                                    <TableHead>Frequency</TableHead>
                                    <TableHead>Duration</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {healthRecords.therapies.map((therapy, i) => (
                                    <TableRow key={i}>
                                        <TableCell>{therapy.name}</TableCell>
                                        <TableCell>{therapy.frequency}</TableCell>
                                        <TableCell>{therapy.duration}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </CardContent>
    </Card>
);

// --- Main Dashboard Component ---

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => navigate(-1)}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-md">
                <Heart className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Patient Portal</h1>
                <p className="text-xs text-muted-foreground">Welcome, {user?.email?.split('@')[0]}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button asChild variant="link" size="sm">
                <Link to="/">Marketing Page</Link>
              </Button>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8 max-w-7xl mx-auto">
            <Tabs defaultValue="tracking" className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
                    <TabsTrigger value="tracking"><TrendingUp className="w-4 h-4 mr-2" />Therapy Tracking</TabsTrigger>
                    <TabsTrigger value="feedback"><MessageSquare className="w-4 h-4 mr-2" />Feedback & Care</TabsTrigger>
                    <TabsTrigger value="records"><FileTextIcon className="w-4 h-4 mr-2" />Health Records</TabsTrigger>
                    <TabsTrigger value="schedule"><CalendarDays className="w-4 h-4 mr-2" />Scheduling</TabsTrigger>
                    <TabsTrigger value="history"><History className="w-4 h-4 mr-2" />History</TabsTrigger>
                </TabsList>
                
                <TabsContent value="tracking" className="mt-6">
                    <TherapyTrackingDashboard />
                </TabsContent>
                <TabsContent value="feedback" className="mt-6">
                    <FeedbackCareDashboard />
                </TabsContent>
                <TabsContent value="records" className="mt-6">
                    <DigitalHealthRecordsDashboard />
                </TabsContent>
                <TabsContent value="schedule" className="mt-6">
                    <AppointmentScheduler />
                </TabsContent>
                <TabsContent value="history" className="mt-6">
                    <AppointmentHistory />
                </TabsContent>
            </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
