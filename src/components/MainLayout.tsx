import React, { useState, useEffect } from 'react';
import { cn } from '@/components/lib/utils';
import { useMobile } from '@/components/hooks/use-mobile';
import { AnimatedBubbleParticles } from '@/components/ui/animated-bubble-particles';
import { Button } from '@/components/ui/button';
import { Menu, X, Home, TrendingUp, History, Video, Settings } from 'lucide-react';

interface HeaderProps {
  toggleSidebar: () => void;
  isMobile: boolean;
}

// Mock Header component - in a full app, this would be in its own file
const Header: React.FC<HeaderProps> = ({ toggleSidebar, isMobile }) => {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between px-4 md:px-6 bg-gradient-to-r from-gray-900 to-black/80 backdrop-blur-md border-b border-white/10 shadow-lg">
      {isMobile && (
        <Button variant="ghost" size="icon" onClick={toggleSidebar} className="text-white">
          <Menu className="h-6 w-6" />
        </Button>
      )}
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-white tracking-wider">YouTube Clone</h1>
      </div>
      <div className="flex items-center gap-4">
        {/* User profile, search, etc. */}
        <span className="text-white/70 text-sm hidden md:block">Welcome User!</span>
      </div>
    </header>
  );
};

interface AppSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isMobile: boolean;
}

// Mock AppSidebar component - in a full app, this would be in its own file
const AppSidebar: React.FC<AppSidebarProps> = ({ isOpen, onClose, isMobile }) => {
  const navItems = [
    { icon: Home, label: 'Home' },
    { icon: TrendingUp, label: 'Trending' },
    { icon: History, label: 'History' },
    { icon: Video, label: 'Your Videos' },
    { icon: Settings, label: 'Settings' },
  ];

  return (
    <>
      {isMobile && isOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 transform bg-gradient-to-br from-gray-950 to-black backdrop-blur-md border-r border-white/10 shadow-xl transition-transform duration-300 ease-in-out",
          {
            "translate-x-0": isOpen,
            "-translate-x-full": !isOpen && isMobile,
            "md:translate-x-0": !isMobile, // Always visible on desktop
          }
        )}
      >
        {isMobile && (
          <div className="flex justify-end p-4">
            <Button variant="ghost" size="icon" onClick={onClose} className="text-white">
              <X className="h-6 w-6" />
            </Button>
          </div>
        )}
        <nav className="flex flex-col gap-2 p-4 pt-8">
          {navItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-white/80 transition-all hover:bg-white/10 hover:text-white"
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
};

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const isMobile = useMobile(); // Custom hook to detect mobile screen size
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    // Close sidebar on desktop if it was open on mobile
    if (!isMobile) {
      setIsSidebarOpen(false);
    }
  }, [isMobile]);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      <Header toggleSidebar={toggleSidebar} isMobile={isMobile} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar component */}
        <AppSidebar isOpen={isSidebarOpen} onClose={toggleSidebar} isMobile={isMobile} />

        {/* Main Content Area */}
        <main
          className={cn(
            "flex-1 overflow-auto p-4 md:p-6 transition-all duration-300",
            !isMobile && "md:ml-64" // Apply left margin only on desktop when sidebar is fixed
          )}
        >
          <AnimatedBubbleParticles
            className="min-h-[calc(100vh-4rem)] w-full rounded-lg p-6 md:p-8"
            containerClassName="rounded-lg"
            bubbleColor="hsla(0, 0%, 100%, 0.1)"
            glowColor="hsla(0, 0%, 100%, 0.05)"
          >
            {children}
          </AnimatedBubbleParticles>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
