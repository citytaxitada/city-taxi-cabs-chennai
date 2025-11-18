import { useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface PriceEditorProps {
  basePrice: number;
  tripDetails: any;
  onPriceChange: (totalPrice: number, breakdown: any) => void;
}

export const PriceEditor = ({ basePrice, tripDetails, onPriceChange }: PriceEditorProps) => {
  const [nightSurcharge, setNightSurcharge] = useState(false);
  const [extraBaggage, setExtraBaggage] = useState("0");
  const [childSeat, setChildSeat] = useState(false);
  const [acDiscount, setAcDiscount] = useState(false);

  useEffect(() => {
    calculateTotal();
  }, [nightSurcharge, extraBaggage, childSeat, acDiscount]);

  const calculateTotal = () => {
    let total = basePrice;
    let nightCharge = 0;
    let baggageCharge = 0;
    let seatCharge = 0;

    if (nightSurcharge) {
      nightCharge = Math.round(basePrice * 0.2);
      total += nightCharge;
    }

    if (extraBaggage !== "0") {
      baggageCharge = parseInt(extraBaggage) * 50;
      total += baggageCharge;
    }

    if (childSeat) {
      seatCharge = 200;
      total += seatCharge;
    }

    if (acDiscount) {
      total = Math.round(total * 0.95);
    }

    onPriceChange(total, {
      baseFare: basePrice,
      nightSurcharge: nightCharge,
      extraBaggage: baggageCharge,
      childSeat: seatCharge
    });
  };

  const resetToQuote = () => {
    setNightSurcharge(false);
    setExtraBaggage("0");
    setChildSeat(false);
    setAcDiscount(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">Customize Your Quote</h3>
        <Button variant="ghost" size="sm" onClick={resetToQuote}>
          Reset to Original
        </Button>
      </div>

      <div className="bg-muted/50 p-4 rounded-lg space-y-4">
        {/* Night Surcharge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Label htmlFor="night-surcharge">Night Surcharge (10pm-6am)</Label>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Additional 20% charge for night travel between 10pm and 6am</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm">+20%</span>
            <Switch
              id="night-surcharge"
              checked={nightSurcharge}
              onCheckedChange={setNightSurcharge}
            />
          </div>
        </div>

        {/* Extra Baggage */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Label htmlFor="extra-baggage">Extra Baggage (above 20kg)</Label>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>₹50 per kg for baggage exceeding 20kg free allowance</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <Select value={extraBaggage} onValueChange={setExtraBaggage}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0">0 kg</SelectItem>
              <SelectItem value="5">5 kg</SelectItem>
              <SelectItem value="10">10 kg</SelectItem>
              <SelectItem value="15">15 kg</SelectItem>
              <SelectItem value="20">20 kg</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Child Seat */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Label htmlFor="child-seat">Child Seat Required</Label>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Add ₹200 for a child safety seat</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm">+₹200</span>
            <Switch
              id="child-seat"
              checked={childSeat}
              onCheckedChange={setChildSeat}
            />
          </div>
        </div>

        {/* AC Discount */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Label htmlFor="ac-discount">AC Off Discount</Label>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Save 5% by opting for non-AC travel</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm">-5%</span>
            <Switch
              id="ac-discount"
              checked={acDiscount}
              onCheckedChange={setAcDiscount}
            />
          </div>
        </div>
      </div>

      <div className="bg-primary/10 p-4 rounded-lg">
        <p className="text-sm text-muted-foreground mb-2">
          Note: All price adjustments are non-binding and subject to final confirmation by our team.
        </p>
      </div>
    </div>
  );
};
