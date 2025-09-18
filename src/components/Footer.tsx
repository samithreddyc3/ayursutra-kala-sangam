import React from 'react';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer id="contact" className="gradient-subtle border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-md">
                <Heart className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">AyurSutra</h3>
                <p className="text-xs text-muted-foreground">Panchakarma Management</p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Transforming Panchakarma therapy management with authentic Ayurvedic principles 
              and modern digital solutions.
            </p>
            <div className="text-sm text-muted-foreground">
              <p className="font-medium text-foreground mb-1">Sponsored by:</p>
              <p>Ministry of Ayush</p>
              <p>All India Institute of Ayurveda (AIIA)</p>
            </div>
          </div>

          {/* Solutions */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Solutions</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Therapy Scheduling</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Patient Management</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Real-time Tracking</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Analytics Dashboard</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Mobile App</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Resources</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Training Materials</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Support Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Case Studies</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Get in Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary" />
                <span>contact@ayursutra.gov.in</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-secondary" />
                <span>+91 11 1234 5678</span>
              </div>
              <div className="flex items-start space-x-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-accent mt-0.5" />
                <span>All India Institute of Ayurveda<br />Sarita Vihar, New Delhi - 110076</span>
              </div>
            </div>
            
            <div className="pt-4">
              <Button asChild className="gradient-primary text-primary-foreground hover:opacity-90 shadow-glow w-full">
                <Link to="/auth">Request Demo</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-muted-foreground text-sm">
                © 2025 AyurSutra. A Government of India Initiative under Ministry of Ayush.
              </p>
              <p className="text-muted-foreground text-xs mt-1">
                All rights reserved. Developed for the advancement of traditional Ayurvedic healthcare.
              </p>
            </div>
            
            <div className="flex space-x-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Security</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
