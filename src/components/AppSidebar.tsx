import React from 'react';
import { HomeIcon, CompassIcon, ZapIcon, RssIcon, LibraryIcon, HistoryIcon, VideoIcon, ClockIcon, ThumbsUpIcon, SettingsIcon, FlagIcon, HelpCircleIcon, SendIcon } from 'lucide-react';
import { Sidebar, SidebarItem, SidebarSection, SidebarFooter, SidebarCollapseButton } from '@/components/ui/sidebar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

interface Subscription {
  id: string;
  name: string;
  avatarUrl: string;
}

const mockSubscriptions: Subscription[] = [
  { id: '1', name: 'Tech Insights', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=TI' },
  { id: '2', name: 'Coding Tutorials', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=CT' },
  { id: '3', name: 'Gaming Zone', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=GZ' },
  { id: '4', name: 'Design Studio', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=DS' },
  { id: '5', name: 'Vlog Adventures', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=VA' },
  { id: '6', name: 'Music Mixes', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=MM' },
  { id: '7', name: 'Cooking Channel', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=CC' },
  { id: '8', name: 'Fitness Daily', avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=FD' },
];

const AppSidebar: React.FC = () => {
  return (
    <Sidebar collapsible className="h-full border-r border-gray-800 bg-gradient-to-b from-gray-900 to-black">
      <div className="flex h-16 items-center px-4 md:px-6">
        <SidebarCollapseButton className="mr-2 text-white hover:bg-gray-700" />
        <a href="/" className="flex items-center gap-2 text-lg font-semibold text-white">
          <SendIcon className="h-6 w-6 text-red-500" />
          <span className="sr-only md:not-sr-only">YouTube Clone</span>
        </a>
      </div>
      <ScrollArea className="h-[calc(100vh-4rem)]">
        <div className="px-4 py-2">
          <SidebarSection>
            <SidebarItem icon={<HomeIcon />} label="Home" href="/" />
            <SidebarItem icon={<CompassIcon />} label="Explore" href="/explore" />
            <SidebarItem icon={<ZapIcon />} label="Shorts" href="/shorts" />
            <SidebarItem icon={<RssIcon />} label="Subscriptions" href="/subscriptions" />
          </SidebarSection>

          <Separator className="my-4 bg-gray-700" />

          <SidebarSection title="You">
            <SidebarItem icon={<LibraryIcon />} label="Library" href="/library" />
            <SidebarItem icon={<HistoryIcon />} label="History" href="/history" />
            <SidebarItem icon={<VideoIcon />} label="Your Videos" href="/your-videos" />
            <SidebarItem icon={<ClockIcon />} label="Watch Later" href="/watch-later" />
            <SidebarItem icon={<ThumbsUpIcon />} label="Liked Videos" href="/liked-videos" />
          </SidebarSection>

          <Separator className="my-4 bg-gray-700" />

          <SidebarSection title="Subscriptions">
            {mockSubscriptions.map((sub) => (
              <SidebarItem
                key={sub.id}
                icon={
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={sub.avatarUrl} alt={sub.name} />
                    <AvatarFallback>{sub.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                }
                label={sub.name}
                href={`/channel/${sub.id}`}
              />
            ))}
          </SidebarSection>
        </div>
      </ScrollArea>

      <SidebarFooter className="p-4 border-t border-gray-800 bg-gray-950/50 backdrop-blur-sm">
        <SidebarSection>
          <SidebarItem icon={<SettingsIcon />} label="Settings" href="/settings" />
          <SidebarItem icon={<FlagIcon />} label="Report History" href="/report-history" />
          <SidebarItem icon={<HelpCircleIcon />} label="Help" href="/help" />
        </SidebarSection>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
