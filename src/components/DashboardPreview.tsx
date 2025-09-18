import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Calendar,
  Users,
  Activity,
  BarChart3,
  Bell,
  ChevronRight,
  Clock,
  User
} from 'lucide-react';
import { Link } from 'react-router-dom';

const DashboardPreview = () => {
  const todayAppointments = [
    { time: "09:00 AM", patient: "Priya Sharma", therapy: "Abhyanga", status: "confirmed" },
    { time: "10:30 AM", patient: "Rajesh Kumar", therapy: "Shirodhara", status: "in-progress" },
    { time: "02:00 PM", patient: "Meera Patel", therapy: "Panchakarma", status: "upcoming" },
    { time: "03:30 PM", patient: "Arjun Singh", therapy: "Karna Purana", status: "upcoming" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-success/10 text-success border-success/20';
      case 'in-progress':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'upcoming':
        return 'bg-accent/10 text-accent border-accent/20';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section id="dashboard" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge className="gradient-secondary text-secondary-foreground font-medium px-4 py-2">
            Live Preview
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
            Intelligent
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Dashboard</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Get a comprehensive view of your Panchakarma center with real-time analytics, 
            patient management, and therapy scheduling all in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Quick Stats */}
          <div className="space-y-6">
            {/* Today's Overview */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>Today's Overview</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-primary/5 rounded-lg border border-primary/10">
                    <div className="text-2xl font-bold text-primary">12</div>
                    <div className="text-xs text-muted-foreground">Appointments</div>
                  </div>
                  <div className="text-center p-3 bg-secondary/5 rounded-lg border border-secondary/10">
                    <div className="text-2xl font-bold text-secondary">8</div>
                    <div className="text-xs text-muted-foreground">Completed</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground font-medium">67%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full" style={{ width: '67%' }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="w-5 h-5 text-secondary" />
                  <span>Quick Actions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start border-primary/20 hover:bg-primary/5">
                  <Users className="w-4 h-4 mr-2" />
                  Add New Patient
                </Button>
                <Button variant="outline" className="w-full justify-start border-secondary/20 hover:bg-secondary/5">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Therapy
                </Button>
                <Button variant="outline" className="w-full justify-start border-accent/20 hover:bg-accent/5">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Reports
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Center - Main Dashboard */}
          <div className="lg:col-span-2 space-y-6">
            {/* Dashboard Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/1000x600/F4C152/333333?text=Dashboard+Preview" 
                alt="AyurSutra Dashboard Interface" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              
              {/* Overlay Elements */}
              <div className="absolute top-4 left-4">
                <Badge className="gradient-primary text-primary-foreground">
                  Live Dashboard
                </Badge>
              </div>
            </div>

            {/* Today's Schedule */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-accent" />
                    <span>Today's Schedule</span>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/5">
                    View All <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {todayAppointments.map((appointment, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border border-border/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-card rounded-full flex items-center justify-center border border-border">
                          <User className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{appointment.patient}</div>
                          <div className="text-sm text-muted-foreground flex items-center space-x-2">
                            <span>{appointment.time}</span>
                            <span>•</span>
                            <span>{appointment.therapy}</span>
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className={getStatusColor(appointment.status)}>
                        {appointment.status.replace('-', ' ')}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 p-8 bg-card rounded-2xl shadow-lg border border-border/50">
          <div className="space-y-4 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground">
              Experience the Future of Panchakarma Management
            </h3>
            <p className="text-muted-foreground">
              Join leading Ayurveda centers across India who trust AyurSutra for their therapy management needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="gradient-primary text-primary-foreground hover:opacity-90 shadow-glow px-8 py-3">
                <Link to="/auth">
                  <Bell className="w-4 h-4 mr-2" />
                  Schedule Live Demo
                </Link>
              </Button>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary-light px-8 py-3">
                Contact Sales Team
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
