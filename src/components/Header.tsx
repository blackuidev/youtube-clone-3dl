import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  Search,
  Upload,
  Bell,
  Youtube,
} from "lucide-react";
import { cn } from "@/components/lib/utils";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ToggleTheme } from "@/components/ui/toggle-theme";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useMobile } from "@/components/hooks/use-mobile";

interface HeaderProps {
  // Any props for the header, e.g., user info
}

export const Header: React.FC<HeaderProps> = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isMobile = useMobile(); // Use the custom hook from src/components/hooks/use-mobile.tsx

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Implement search logic here
    console.log("Searching...");
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50",
        "backdrop-blur-md bg-white/10 dark:bg-gray-900/10",
        "border-b border-white/20 dark:border-gray-800/20",
        "shadow-lg"
      )}
    >
      <div className="container mx-auto flex items-center justify-between p-4 md:px-8 h-16">
        {/* Left Section: Logo and Mobile Menu Trigger */}
        <div className="flex items-center gap-4">
          {isMobile && (
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open mobile menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-full sm:max-w-xs bg-gradient-to-br from-gray-900 to-black border-r border-gray-700/50 p-6 flex flex-col gap-6">
                <div className="flex items-center gap-2 mb-4">
                  <Youtube className="h-8 w-8 text-red-600" />
                  <span className="text-xl font-bold text-white">YouTube</span>
                </div>
                {/* Mobile Search Bar */}
                <form onSubmit={handleSearch} className="relative flex w-full">
                  <Input
                    type="search"
                    placeholder="Search..."
                    className="flex-grow rounded-l-full bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-red-600 focus:border-transparent hover:border-red-600 transition-all duration-300 pl-4 pr-10"
                  />
                  <Button
                    type="submit"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full rounded-r-full text-gray-400 hover:text-white hover:bg-gray-700 transition-all duration-300"
                  >
                    <Search className="h-5 w-5" />
                    <span className="sr-only">Search</span>
                  </Button>
                </form>

                {/* Mobile Action Icons */}
                <div className="flex flex-col gap-4 mt-6">
                  <Button variant="ghost" className="justify-start text-white hover:bg-gray-800">
                    <Upload className="mr-3 h-5 w-5" /> Upload Video
                  </Button>
                  <Button variant="ghost" className="justify-start text-white hover:bg-gray-800">
                    <Bell className="mr-3 h-5 w-5" /> Notifications
                  </Button>
                  <div className="flex items-center justify-between mt-4 p-2 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center gap-3 text-white">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cfc38eb0?auto=format&fit=crop&q=80&w=2940&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="@User" />
                            <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">User Name</span>
                    </div>
                    <ToggleTheme />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          )}

          <Link to="/" className="flex items-center gap-2 group">
            <Youtube className="h-8 w-8 text-red-600 group-hover:scale-110 transition-transform duration-300" />
            <span className="text-xl font-bold text-white hidden md:block group-hover:text-red-600 transition-colors duration-300">
              YouTube
            </span>
          </Link>
        </div>

        {/* Middle Section: Search Bar (Desktop Only) */}
        <div className="flex-1 max-w-xl mx-auto hidden md:block">
          <form onSubmit={handleSearch} className="relative flex w-full">
            <Input
              type="search"
              placeholder="Search..."
              className="flex-grow rounded-l-full bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-red-600 focus:border-transparent hover:border-red-600 transition-all duration-300 pl-4 pr-10"
            />
            <Button
              type="submit"
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0 h-full rounded-r-full text-gray-400 hover:text-white hover:bg-gray-700 transition-all duration-300"
            >
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>
          </form>
        </div>

        {/* Right Section: Action Icons (Desktop Only) */}
        <div className="flex items-center gap-4 hidden md:flex">
          <Button variant="ghost" size="icon" className="text-white hover:bg-gray-700 transition-colors duration-300">
            <Upload className="h-6 w-6" />
            <span className="sr-only">Upload Video</span>
          </Button>
          <Button variant="ghost" size="icon" className="text-white hover:bg-gray-700 transition-colors duration-300">
            <Bell className="h-6 w-6" />
            <span className="sr-only">Notifications</span>
          </Button>
          <Avatar className="h-9 w-9 cursor-pointer border-2 border-transparent hover:border-red-600 transition-colors duration-300">
            <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cfc38eb0?auto=format&fit=crop&q=80&w=2940&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="User Avatar" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <ToggleTheme />
        </div>
      </div>
    </header>
  );
};
