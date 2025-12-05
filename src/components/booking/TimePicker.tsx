import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface TimePickerProps {
  value: string;
  onChange: (time: string) => void;
  placeholder?: string;
  className?: string;
}

export const TimePicker = ({ value, onChange, placeholder = "Select time", className }: TimePickerProps) => {
  const [open, setOpen] = useState(false);
  const [selectedHour, setSelectedHour] = useState<number | null>(null);

  const hours = Array.from({ length: 24 }, (_, i) => i);

  const handleHourSelect = (hour: number) => {
    setSelectedHour(hour);
  };

  const handleMinuteSelect = (minute: number) => {
    if (selectedHour !== null) {
      const timeStr = `${selectedHour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      onChange(timeStr);
      setOpen(false);
      setSelectedHour(null);
    }
  };

  const formatDisplayTime = (time: string) => {
    if (!time) return placeholder;
    const [hours, minutes] = time.split(':');
    const h = parseInt(hours);
    const period = h >= 12 ? 'PM' : 'AM';
    const displayHour = h % 12 || 12;
    return `${displayHour}:${minutes} ${period}`;
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-start text-left font-normal pl-10 relative",
            "focus:ring-2 focus:ring-primary focus:border-primary",
            "hover:border-primary/50 transition-colors",
            !value && "text-muted-foreground",
            className
          )}
        >
          <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          {formatDisplayTime(value)}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4" align="start">
        {selectedHour === null ? (
          <div>
            <div className="text-sm font-medium mb-3 text-center">Select Hour</div>
            <div className="grid grid-cols-6 gap-2">
              {hours.map((hour) => (
                <Button
                  key={hour}
                  variant="outline"
                  className="h-10 text-sm hover:bg-primary hover:text-primary-foreground"
                  onClick={() => handleHourSelect(hour)}
                >
                  {hour.toString().padStart(2, '0')}
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedHour(null)}
              >
                ← Back
              </Button>
              <div className="text-sm font-medium">
                {selectedHour.toString().padStart(2, '0')}:__
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <Button
                variant="outline"
                className="h-12 hover:bg-primary hover:text-primary-foreground"
                onClick={() => handleMinuteSelect(0)}
              >
                00
              </Button>
              <Button
                variant="outline"
                className="h-12 hover:bg-primary hover:text-primary-foreground"
                onClick={() => handleMinuteSelect(15)}
              >
                15
              </Button>
              <Button
                variant="outline"
                className="h-12 hover:bg-primary hover:text-primary-foreground"
                onClick={() => handleMinuteSelect(30)}
              >
                30
              </Button>
              <Button
                variant="outline"
                className="h-12 hover:bg-primary hover:text-primary-foreground"
                onClick={() => handleMinuteSelect(45)}
              >
                45
              </Button>
            </div>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
};
