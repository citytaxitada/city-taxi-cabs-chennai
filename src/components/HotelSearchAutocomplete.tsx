import { useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { useGoogleMaps } from '@/hooks/useGoogleMaps';

interface HotelSearchAutocompleteProps {
  placeholder?: string;
  onSelect?: (hotel: { name: string; address: string; placeId: string }) => void;
  className?: string;
}

export const HotelSearchAutocomplete = ({ 
  placeholder = "Search hotels in Chennai & Tamil Nadu...",
  onSelect,
  className = ""
}: HotelSearchAutocompleteProps) => {
  const { loaded, loadMaps } = useGoogleMaps();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<google.maps.places.AutocompletePrediction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const autocompleteService = useRef<google.maps.places.AutocompleteService | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (loaded && window.google?.maps?.places) {
      autocompleteService.current = new google.maps.places.AutocompleteService();
    }
  }, [loaded]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) &&
          inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!autocompleteService.current || query.length < 2) {
      setSuggestions([]);
      return;
    }

    setIsLoading(true);

    const request: google.maps.places.AutocompletionRequest = {
      input: query,
      types: ['lodging'],
      componentRestrictions: { country: 'in' },
      // Bias towards Chennai & Tamil Nadu region
      locationBias: {
        center: { lat: 13.0827, lng: 80.2707 }, // Chennai center
        radius: 300000 // 300km radius covers Tamil Nadu
      } as google.maps.CircleLiteral
    };

    autocompleteService.current.getPlacePredictions(request, (predictions, status) => {
      setIsLoading(false);
      if (status === google.maps.places.PlacesServiceStatus.OK && predictions) {
        // Filter to only show hotels in Tamil Nadu, Pondicherry, or Andhra Pradesh
        const filteredPredictions = predictions.filter(p => 
          p.description.toLowerCase().includes('tamil nadu') ||
          p.description.toLowerCase().includes('chennai') ||
          p.description.toLowerCase().includes('pondicherry') ||
          p.description.toLowerCase().includes('puducherry') ||
          p.description.toLowerCase().includes('andhra pradesh') ||
          p.description.toLowerCase().includes('karnataka') ||
          p.description.toLowerCase().includes('kerala')
        );
        setSuggestions(filteredPredictions.length > 0 ? filteredPredictions : predictions.slice(0, 5));
        setShowDropdown(true);
      } else {
        setSuggestions([]);
      }
    });
  }, [query]);

  const handleSelect = (prediction: google.maps.places.AutocompletePrediction) => {
    setQuery(prediction.structured_formatting.main_text);
    setShowDropdown(false);
    onSelect?.({
      name: prediction.structured_formatting.main_text,
      address: prediction.structured_formatting.secondary_text || '',
      placeId: prediction.place_id
    });
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => { if (!loaded) loadMaps(); if (suggestions.length > 0) setShowDropdown(true); }}
          className="pl-9 pr-8 h-10 text-sm"
        />
        {isLoading && (
          <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
        )}
      </div>
      
      {showDropdown && suggestions.length > 0 && (
        <div 
          ref={dropdownRef}
          className="absolute z-50 w-full mt-1 bg-background border border-border rounded-lg shadow-lg max-h-60 overflow-y-auto"
        >
          {suggestions.map((suggestion) => (
            <button
              key={suggestion.place_id}
              onClick={() => handleSelect(suggestion)}
              className="w-full px-3 py-2 text-left hover:bg-primary/5 flex items-start gap-2 border-b border-border/50 last:border-0"
            >
              <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{suggestion.structured_formatting.main_text}</p>
                <p className="text-xs text-muted-foreground truncate">{suggestion.structured_formatting.secondary_text}</p>
              </div>
            </button>
          ))}
        </div>
      )}
      
      {!loaded && (
        <p className="text-xs text-muted-foreground mt-1">Loading hotel search...</p>
      )}
    </div>
  );
};
