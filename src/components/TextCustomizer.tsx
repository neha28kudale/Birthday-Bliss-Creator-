import { CardData } from "@/pages/Index";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Type } from "lucide-react";

interface TextCustomizerProps {
  cardData: CardData;
  setCardData: (data: CardData) => void;
}

const fonts = [
  { value: "Playfair Display", label: "Playfair Display" },
  { value: "Dancing Script", label: "Dancing Script" },
  { value: "Pacifico", label: "Pacifico" },
  { value: "Satisfy", label: "Satisfy" },
  { value: "Great Vibes", label: "Great Vibes" },
  { value: "Courgette", label: "Courgette" },
  { value: "Cookie", label: "Cookie" },
  { value: "Amatic SC", label: "Amatic SC" },
  { value: "Caveat", label: "Caveat" },
  { value: "Kalam", label: "Kalam" },
];

const textColors = [
  { value: "#1a1a1a", label: "Dark", color: "bg-gray-900" },
  { value: "#ffffff", label: "White", color: "bg-white" },
  { value: "#ef4444", label: "Red", color: "bg-red-500" },
  { value: "#f97316", label: "Orange", color: "bg-orange-500" },
  { value: "#eab308", label: "Yellow", color: "bg-yellow-500" },
  { value: "#22c55e", label: "Green", color: "bg-green-500" },
  { value: "#3b82f6", label: "Blue", color: "bg-blue-500" },
  { value: "#a855f7", label: "Purple", color: "bg-purple-500" },
  { value: "#ec4899", label: "Pink", color: "bg-pink-500" },
];

export const TextCustomizer = ({ cardData, setCardData }: TextCustomizerProps) => {
  return (
    <div className="space-y-4 p-4 rounded-lg bg-muted/30 border border-border">
      <div className="flex items-center gap-2 mb-4">
        <Type className="w-5 h-5 text-primary" />
        <h3 className="font-body font-bold text-base">Text Styling</h3>
      </div>

      {/* Font Family */}
      <div className="space-y-2">
        <Label className="text-sm font-body font-semibold">Font Family</Label>
        <Select
          value={cardData.fontFamily}
          onValueChange={(value) => setCardData({ ...cardData, fontFamily: value })}
        >
          <SelectTrigger className="font-body">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {fonts.map((font) => (
              <SelectItem key={font.value} value={font.value} style={{ fontFamily: font.value }}>
                {font.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Font Size */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-body font-semibold">Font Size</Label>
          <span className="text-sm text-muted-foreground font-body">{cardData.fontSize}px</span>
        </div>
        <Slider
          value={[cardData.fontSize]}
          onValueChange={(value) => setCardData({ ...cardData, fontSize: value[0] })}
          min={24}
          max={96}
          step={4}
          className="w-full"
        />
      </div>

      {/* Text Color */}
      <div className="space-y-2">
        <Label className="text-sm font-body font-semibold">Text Color</Label>
        <div className="grid grid-cols-5 gap-2">
          {textColors.map((color) => (
            <button
              key={color.value}
              onClick={() => setCardData({ ...cardData, textColor: color.value })}
              className={`h-10 rounded-lg ${color.color} border-2 transition-all ${
                cardData.textColor === color.value
                  ? "border-primary ring-4 ring-primary/20 scale-110"
                  : "border-border hover:border-primary/50"
              }`}
              title={color.label}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
