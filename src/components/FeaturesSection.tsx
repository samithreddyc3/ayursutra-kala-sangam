import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar, 
  Users, 
  Bell, 
  Activity, 
  BarChart3, 
  Shield, 
  Smartphone, 
  Clock,
  Heart,
  FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const FeaturesSection = () => {
  const features = [
    {
      icon: Calendar,
      title: "Automated Therapy Scheduling",
      description: "Smart scheduling system with multi-practitioner calendar management, resource allocation, and conflict resolution algorithms.",
      badge: "Core Feature",
      color: "primary"
    },
    {
      icon: Users,
      title: "Comprehensive Patient Management",
      description: "Complete patient profiles with Prakriti assessment, medical history tracking, and personalized treatment plans.",
      badge: "Essential",
      color: "secondary"
    },
    {
      icon: Bell,
      title: "Multi-Channel Notifications",
      description: "Automated alerts via SMS, email, WhatsApp, and in-app notifications for appointments and care instructions.",
      badge: "Communication",
      color: "accent"
    },
    {
      icon: Activity,
      title: "Real-Time Therapy Tracking",
      description: "Live session monitoring with practitioner notes, patient vitals tracking, and automated documentation.",
      badge: "Innovation",
      color: "primary"
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics & Visualization",
      description: "Progress dashboards with Ayurvedic health indicators, therapy effectiveness charts, and predictive analytics.",
      badge: "Intelligence",
      color: "secondary"
    },
    {
      icon: Shield,
      title: "HIPAA/GDPR Compliant Security",
      description: "End-to-end encryption, multi-factor authentication, and role-based access control for data protection.",
      badge: "Security",
      color: "accent"
    },
    {
      icon: Smartphone,
      title: "Mobile Application",
      description: "Patient-friendly mobile interface with appointment booking, health tips, and emergency contact features.",
      badge: "Accessibility",
      color: "primary"
    },
    {
      icon: Clock,
      title: "Integrated Feedback Loop",
      description: "Post-session surveys, symptom tracking, treatment satisfaction scoring, and adaptive scheduling.",
      badge: "Quality",
      color: "secondary"
    },
    {
      icon: Heart,
      title: "Ayurvedic Protocol Library",
      description: "Standardized Panchakarma protocols, seasonal therapy recommendations, and traditional treatment guidelines.",
      badge: "Tradition",
      color: "accent"
    },
    {
      icon: FileText,
      title: "Administrative Dashboard",
      description: "Center performance metrics, revenue tracking, staff management, and compliance reporting tools.",
      badge: "Management",
      color: "primary"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return 'gradient-primary text-primary-foreground';
      case 'secondary':
        return 'gradient-secondary text-secondary-foreground';
      case 'accent':
        return 'gradient-accent text-accent-foreground';
      default:
        return 'gradient-primary text-primary-foreground';
    }
  };

  const getBadgeClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return 'bg-primary-light text-primary border-primary/20';
      case 'secondary':
        return 'bg-secondary-light text-secondary border-secondary/20';
      case 'accent':
        return 'bg-accent-light text-accent border-accent/20';
      default:
        return 'bg-primary-light text-primary border-primary/20';
    }
  };

  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge className="gradient-accent text-accent-foreground font-medium px-4 py-2">
            Complete Solution
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
            Comprehensive Features for
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> Modern Ayurveda</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            AyurSutra combines traditional Ayurvedic wisdom with cutting-edge technology to deliver 
            a complete Panchakarma management solution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getColorClasses(feature.color)} shadow-md group-hover:shadow-glow transition-all duration-300`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <Badge variant="outline" className={`${getBadgeClasses(feature.color)} text-xs`}>
                    {feature.badge}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Ready to transform your Panchakarma practice?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="gradient-primary text-primary-foreground hover:opacity-90 shadow-glow px-8 py-3 rounded-lg font-semibold transition-all">
              <Link to="/auth">Schedule Demo</Link>
            </Button>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary-light px-8 py-3 rounded-lg font-semibold transition-all">
              View Documentation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
