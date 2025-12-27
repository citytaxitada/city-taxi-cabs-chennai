import { CalendarClock } from "lucide-react";
import logo from "@/assets/city-cabs-logo.webp";

interface TimestampBadgeProps {
  className?: string;
}

const TimestampBadge = ({ className = "" }: TimestampBadgeProps) => {
  // Calculate the last 15-day update date (1st and 15th of each month)
  const getLastUpdateDate = () => {
    const now = new Date();
    const day = now.getDate();
    const month = now.getMonth();
    const year = now.getFullYear();
    
    let lastUpdate: Date;
    if (day >= 15) {
      // Last update was 15th of current month
      lastUpdate = new Date(year, month, 15, 9, 0, 0);
    } else {
      // Last update was 1st of current month
      lastUpdate = new Date(year, month, 1, 9, 0, 0);
    }
    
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
