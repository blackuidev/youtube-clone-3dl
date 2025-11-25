import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Play } from 'lucide-react';

interface VideoCardProps {
  thumbnailUrl: string;
  title: string;
  channelName: string;
  channelAvatarUrl: string;
  views: number;
  uploadDate: string; // e.g., "3 days ago"
  duration: string; // e.g., "12:34"
}

const formatViews = (views: number): string => {
  if (views >= 1_000_000) {
    return `${(views / 1_000_000).toFixed(1)}M`;
  }
  if (views >= 1_000) {
    return `${(views / 1_000).toFixed(0)}K`;
  }
  return views.toString();
};

const VideoCard: React.FC<VideoCardProps> = ({
  thumbnailUrl,
  title,
  channelName,
  channelAvatarUrl,
  views,
  uploadDate,
  duration,
}) => {
  return (
    <Card className="w-full max-w-sm rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-xl group cursor-pointer bg-gradient-to-br from-gray-900/50 to-black/50 border border-gray-800/50 backdrop-blur-sm">
      <div className="relative w-full aspect-video">
        <img
          src={thumbnailUrl}
          alt={title}
          className="w-full h-full object-cover rounded-t-xl"
        />
        <Badge className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-0.5 rounded-md text-xs font-medium">
          {duration}
        </Badge>
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Play className="h-10 w-10 text-white fill-white" />
        </div>
      </div>
      <CardContent className="p-4 flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <Avatar className="h-9 w-9 border border-gray-700">
            <AvatarImage src={channelAvatarUrl} alt={channelName} />
            <AvatarFallback>{channelName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="text-base font-semibold text-white line-clamp-2 leading-tight">
              {title}
            </h3>
            <p className="text-sm text-gray-400 mt-1 hover:text-white transition-colors duration-200">
              {channelName}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">
              {formatViews(views)} views • {uploadDate}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default VideoCard;
