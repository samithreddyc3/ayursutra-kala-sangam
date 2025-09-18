import React from 'react';
import { Button } from "@/components/ui/button";
import { Heart, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-card/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-md">
              <Heart className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">AyurSutra</h1>
              <p className="text-xs text-muted-foreground">Panchakarma Management</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="/#features" className="text-foreground hover:text-primary transition-smooth">
              Features
            </a>
            <a href="/#benefits" className="text-foreground hover:text-primary transition-smooth">
              Benefits
            </a>
            <a href="/#dashboard" className="text-foreground hover:text-primary transition-smooth">
              Dashboard
            </a>
            <a href="/#contact" className="text-foreground hover:text-primary transition-smooth">
              Contact
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary-light">
                  Login
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link to="/auth" className="w-full flex justify-start cursor-pointer">Patient Login</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/auth" className="w-full flex justify-start cursor-pointer">Doctor Login</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button asChild className="gradient-primary text-primary-foreground hover:opacity-90 shadow-glow">
              <Link to="/auth">Request Demo</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-smooth"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <nav className="flex flex-col space-y-4">
              <a href="#features" className="text-foreground hover:text-primary transition-smooth" onClick={() => setIsMenuOpen(false)}>
                Features
              </a>
              <a href="#benefits" className="text-foreground hover:text-primary transition-smooth" onClick={() => setIsMenuOpen(false)}>
                Benefits
              </a>
              <a href="#dashboard" className="text-foreground hover:text-primary transition-smooth" onClick={() => setIsMenuOpen(false)}>
                Dashboard
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-smooth" onClick={() => setIsMenuOpen(false)}>
                Contact
              </a>
              <div className="flex flex-col space-y-2 pt-4">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary-light w-full">
                      Login
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem asChild>
                      <Link to="/auth" className="w-full flex justify-start cursor-pointer">Patient Login</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/auth" className="w-full flex justify-start cursor-pointer">Doctor Login</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button asChild className="gradient-primary text-primary-foreground hover:opacity-90 shadow-glow">
                  <Link to="/auth">Request Demo</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
