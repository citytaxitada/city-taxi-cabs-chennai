import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface TimePickerProps {
  value: string;
  onChange: (time: string) => void;
  placeholder?: string;
  className?: string;
  selectedDate?: string; // YYYY-MM-DD format
}

export const TimePicker = ({ value, onChange, placeholder = "Select time", className, selectedDate }: TimePickerProps) => {
  const [open, setOpen] = useState(false);
  const [selectedHour, setSelectedHour] = useState<number | null>(null);

  const hours = Array.from({ length: 24 }, (_, i) => i);

  // Filter available hours based on current time when date is today
  const availableHours = useMemo(() => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    
    if (selectedDate === today) {
      const currentHour = now.getHours();
      return hours.filter(h => h >= currentHour);
    }
    return hours;
  }, [selectedDate, hours]);

  // Get available minutes for the selected hour
  const getAvailableMinutes = (hour: number) => {
    const allMinutes = [0, 15, 30, 45];
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    
    if (selectedDate === today && hour === now.getHours()) {
      const currentMinute = now.getMinutes();
      return allMinutes.filter(m => m > currentMinute);
    }
    return allMinutes;
  };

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

  const availableMinutes = selectedHour !== null ? getAvailableMinutes(selectedHour) : [];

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
              {availableHours.map((hour) => (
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
            {availableHours.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                No available times for today. Please select a future date.
              </p>
            )}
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
              {availableMinutes.length > 0 ? (
                availableMinutes.map((minute) => (
                  <Button
                    key={minute}
                    variant="outline"
                    className="h-12 hover:bg-primary hover:text-primary-foreground"
                    onClick={() => handleMinuteSelect(minute)}
                  >
                    {minute.toString().padStart(2, '0')}
                  </Button>
                ))
              ) : (
                <p className="col-span-4 text-sm text-muted-foreground text-center py-4">
                  No available times for this hour.
                </p>
              )}
            </div>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
};
