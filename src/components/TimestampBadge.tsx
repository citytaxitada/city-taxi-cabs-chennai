import { CalendarClock } from "lucide-react";
import logo from "@/assets/city-cabs-logo.webp";

interface TimestampBadgeProps {
  className?: string;
}

const TimestampBadge = ({ className = "" }: TimestampBadgeProps) => {
  // Calculate the last 15-day update date
  const getLastUpdateDate = () => {
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    const daysSinceStart = Math.floor((now.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24));
    const intervalsPassed = Math.floor(daysSinceStart / 15);
    const lastUpdateDay = intervalsPassed * 15;
    
    const lastUpdate = new Date(startOfYear);
    lastUpdate.setDate(lastUpdate.getDate() + lastUpdateDay);
    lastUpdate.setHours(9, 0, 0, 0); // Set to 9:00 AM IST
    
    return lastUpdate;
  };

  const lastUpdate = getLastUpdateDate();
  
  const formattedDate = lastUpdate.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
  
  const formattedTime = lastUpdate.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 bg-card border border-border/50 rounded-full shadow-sm ${className}`}>
      <img 
        src={logo} 
        alt="" 
        className="w-5 h-5 object-contain"
        width="20"
        height="20"
        loading="lazy"
        decoding="async"
      />
      <CalendarClock className="w-3.5 h-3.5 text-primary" />
      <span className="text-xs font-medium text-foreground">
        Updated on: {formattedDate} | {formattedTime} IST
      </span>
    </div>
  );
};

export default TimestampBadge;
