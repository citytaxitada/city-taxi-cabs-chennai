/// <reference types="@types/google.maps" />
import { useEffect, useRef, useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useGoogleMaps } from '@/hooks/useGoogleMaps';
import { validCoordinates } from '@/lib/bookingRecovery';

interface LocationAutocompleteProps {
  value: string;
  onChange: (value: string, placeId?: string, coordinates?: { lat: number; lng: number }) => void;
  onRemove?: () => void;
  placeholder: string;
  showRemove?: boolean;
}

export const LocationAutocomplete = ({
  value,
  onChange,
  onRemove,
  placeholder,
  showRemove = false,
}: LocationAutocompleteProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const { loaded, error, loadMaps } = useGoogleMaps();
  const [inputValue, setInputValue] = useState(value);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  // Load Google Maps on focus (lazy loading)
  const handleFocus = () => {
    if (!loaded) {
      loadMaps();
    }
  };

  useEffect(() => {
    if (!loaded || !inputRef.current || autocompleteRef.current) return;

    try {
      const autocomplete = new google.maps.places.Autocomplete(inputRef.current, {
        componentRestrictions: { country: 'in' },
        fields: ['place_id', 'formatted_address', 'geometry'],
      });

      const listener = autocomplete.addListener('place_changed', () => {
        const place = autocomplete.getPlace();
        if (place.formatted_address && place.place_id) {
          const lat = place.geometry?.location?.lat();
          const lng = place.geometry?.location?.lng();
          const candidate = typeof lat === 'number' && typeof lng === 'number' ? { lat, lng } : undefined;
          const coords = validCoordinates(candidate) ? candidate : undefined;
          
          setInputValue(place.formatted_address);
          onChangeRef.current(place.formatted_address, place.place_id, coords);
          setApiError(null);
        }
      });

      autocompleteRef.current = autocomplete;
      return () => {
        listener.remove();
        autocompleteRef.current = null;
      };
    } catch (err) {
      console.error('Error initializing autocomplete:', err);
      setApiError('Unable to load location search. Please type address manually.');
    }
  }, [loaded]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChange(newValue);
  };

  return (
    <div className="space-y-1">
      <div className="relative flex gap-2">
        <div className="relative flex-1">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
          <Input
            ref={inputRef}
            placeholder={placeholder}
            className="pl-10 focus:ring-2 focus:ring-primary focus:border-primary hover:bg-primary/10 transition-colors"
            value={inputValue}
            onChange={handleInputChange}
            onFocus={handleFocus}
          />
        </div>
        {showRemove && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onRemove}
            className="h-10 w-10 min-w-[44px] min-h-[44px]"
            aria-label={`Remove ${placeholder}`}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}
      </div>
      {(error || apiError) && (
        <p className="text-xs text-destructive">
          {apiError || 'Location search unavailable. Please type manually.'}
        </p>
      )}
    </div>
  );
};
