import { Play } from "lucide-react";

interface VideoPlaceholderProps {
  title: string;
  description?: string;
  aspectRatio?: "video" | "square";
}

const VideoPlaceholder = ({ 
  title, 
  description = "Watch our video to learn more about the benefits and features",
  aspectRatio = "video" 
}: VideoPlaceholderProps) => {
  return (
    <div className={`relative w-full ${aspectRatio === "video" ? "aspect-video" : "aspect-square"} bg-gradient-to-br from-primary/10 to-primary/5 rounded-sm overflow-hidden border border-border`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '24px 24px'
        }} />
      </div>
      
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
        {/* Play Button */}
        <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mb-6 transition-transform hover:scale-110 cursor-pointer group">
          <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center shadow-medium">
            <Play className="w-6 h-6 text-accent-foreground ml-1" fill="currentColor" />
          </div>
        </div>
        
        {/* Text */}
        <h4 className="font-serif text-lg font-medium text-foreground mb-2">
          {title}
        </h4>
        <p className="text-sm text-muted-foreground max-w-md">
          {description}
        </p>
        
        {/* Coming Soon Badge */}
        <div className="absolute bottom-4 right-4 px-3 py-1 bg-secondary rounded-sm">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Video Coming Soon
          </span>
        </div>
      </div>
    </div>
  );
};

export default VideoPlaceholder;
