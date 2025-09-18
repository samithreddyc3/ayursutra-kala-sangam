import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Activity, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center gradient-subtle py-20 md:py-0">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8 text-center lg:text-left">
          <div className="space-y-4">
            <Badge className="gradient-accent text-accent-foreground font-medium px-4 py-2">
              Ministry of Ayush Approved
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Transform
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Panchakarma </span>
              Management
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
              Comprehensive digital solution for Panchakarma therapy centers. Automate scheduling, 
              track patient progress, and preserve traditional Ayurvedic authenticity.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button 
              asChild
              size="lg" 
              className="gradient-primary text-primary-foreground hover:opacity-90 shadow-glow text-lg px-8 py-3"
            >
              <Link to="/auth">Request Demo</Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-primary text-primary hover:bg-primary-light text-lg px-8 py-3"
            >
              Learn More
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8">
            <div className="text-center">
              <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mx-auto mb-2">
                <Calendar className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="text-2xl font-bold text-foreground">70%</div>
              <div className="text-sm text-muted-foreground">Fewer Conflicts</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 gradient-secondary rounded-full flex items-center justify-center mx-auto mb-2">
                <Users className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div className="text-2xl font-bold text-foreground">50%</div>
              <div className="text-sm text-muted-foreground">Better Compliance</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mx-auto mb-2">
                <Activity className="w-6 h-6 text-accent-foreground" />
              </div>
              <div className="text-2xl font-bold text-foreground">60%</div>
              <div className="text-sm text-muted-foreground">Better Tracking</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mx-auto mb-2">
                <Award className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="text-2xl font-bold text-foreground">99.5%</div>
              <div className="text-sm text-muted-foreground">Uptime</div>
            </div>
          </div>
        </div>

        {/* Right Content - Hero Image */}
        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/1200x800/E69B5A/FFFFFF?text=AyurSutra+Hero" 
              alt="AyurSutra Panchakarma Management System" 
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
          
          {/* Floating Cards */}
          <div className="absolute -top-6 -right-6 bg-card rounded-2xl shadow-lg p-4 border border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">Next Session</div>
                <div className="text-xs text-muted-foreground">Abhyanga - 2:30 PM</div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl shadow-lg p-4 border border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 gradient-secondary rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">Active Patients</div>
                <div className="text-xs text-muted-foreground">156 in treatment</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
