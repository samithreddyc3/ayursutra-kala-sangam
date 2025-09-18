import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Stethoscope, 
  UserCheck, 
  Settings, 
  CheckCircle,
  TrendingUp,
  Clock
} from 'lucide-react';

const BenefitsSection = () => {
  const userTypes = [
    {
      title: "For Practitioners",
      icon: Stethoscope,
      color: "primary",
      benefits: [
        "Streamlined daily schedule management",
        "Integrated patient consultation tools",
        "Access to traditional protocol library",
        "Performance analytics and insights",
        "Reduced administrative workload by 40%"
      ]
    },
    {
      title: "For Patients",
      icon: UserCheck,
      color: "secondary",
      benefits: [
        "Easy appointment booking and modification",
        "Personalized health tips and guidance",
        "Real-time therapy progress tracking",
        "Automated care reminders and notifications",
        "50% improvement in treatment compliance"
      ]
    },
    {
      title: "For Administrators",
      icon: Settings,
      color: "accent",
      benefits: [
        "Comprehensive center performance metrics",
        "Staff scheduling and resource optimization",
        "Revenue tracking and billing integration",
        "Regulatory compliance reporting",
        "60% reduction in administrative tasks"
      ]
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

  return (
    <section id="benefits" className="py-24 gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge className="gradient-primary text-primary-foreground font-medium px-4 py-2">
            User-Centric Design
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
            Benefits for
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent"> Everyone</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            AyurSutra is designed to benefit every stakeholder in the Panchakarma ecosystem, 
            from practitioners to patients to administrators.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - Benefits Cards */}
          <div className="space-y-6">
            {userTypes.map((userType, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getColorClasses(userType.color)} shadow-md flex-shrink-0`}>
                      <userType.icon className="w-6 h-6" />
                    </div>
                    
                    <div className="flex-1 space-y-3">
                      <h3 className="text-xl font-semibold text-foreground">
                        {userType.title}
                      </h3>
                      
                      <ul className="space-y-2">
                        {userType.benefits.map((benefit, benefitIndex) => (
                          <li key={benefitIndex} className="flex items-start space-x-3">
                            <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Right - Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://img-wrapper.vercel.app/image?url=https://placehold.co/800x1000/4A6B55/FFFFFF?text=Therapy+Room" 
                alt="Modern Ayurvedic therapy room with digital integration" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            
            {/* Floating Metrics */}
            <div className="absolute -top-4 -left-4 bg-card rounded-2xl shadow-lg p-4 border border-border">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">Efficiency Boost</div>
                  <div className="text-2xl font-bold text-primary">70%</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 bg-card rounded-2xl shadow-lg p-4 border border-border">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 gradient-secondary rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-secondary-foreground" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">Time Saved</div>
                  <div className="text-2xl font-bold text-secondary">8hrs/day</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ROI Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 bg-card rounded-2xl shadow-lg border border-border/50">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">₹25L+</div>
            <div className="text-sm text-muted-foreground">Annual Savings</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-secondary mb-2">80%</div>
            <div className="text-sm text-muted-foreground">User Adoption</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">99.5%</div>
            <div className="text-sm text-muted-foreground">System Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">4.8★</div>
            <div className="text-sm text-muted-foreground">User Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
