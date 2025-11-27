import { CardData } from "@/pages/Index";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Cake, Gift, Heart, PartyPopper, Sparkles, Star, Music, Crown, Flame, Zap, Coffee, Sun, Moon, Cloud, Flower2, Smile, Trophy, Diamond } from "lucide-react";
import { toast } from "sonner";

interface StickerPanelProps {
  cardData: CardData;
  setCardData: (data: CardData) => void;
}

const stickers = [
  { id: "cake", icon: "🎂", component: Cake },
  { id: "gift", icon: "🎁", component: Gift },
  { id: "heart", icon: "❤️", component: Heart },
  { id: "party", icon: "🎉", component: PartyPopper },
  { id: "sparkles", icon: "✨", component: Sparkles },
  { id: "star", icon: "⭐", component: Star },
  { id: "music", icon: "🎵", component: Music },
  { id: "crown", icon: "👑", component: Crown },
  { id: "flame", icon: "🔥", component: Flame },
  { id: "zap", icon: "⚡", component: Zap },
  { id: "coffee", icon: "☕", component: Coffee },
  { id: "sun", icon: "☀️", component: Sun },
  { id: "moon", icon: "🌙", component: Moon },
  { id: "cloud", icon: "☁️", component: Cloud },
  { id: "flower", icon: "🌸", component: Flower2 },
  { id: "smile", icon: "😊", component: Smile },
  { id: "trophy", icon: "🏆", component: Trophy },
  { id: "diamond", icon: "💎", component: Diamond },
];

export const StickerPanel = ({ cardData, setCardData }: StickerPanelProps) => {
  const addSticker = (stickerId: string, icon: string) => {
    if (cardData.stickers.length >= 10) {
      toast.error("Maximum 10 stickers allowed");
      return;
    }

    const newSticker = {
      id: `${stickerId}-${Date.now()}`,
      icon,
      x: Math.random() * 60 + 20, // Random position between 20-80%
      y: Math.random() * 60 + 20,
    };

    setCardData({
      ...cardData,
      stickers: [...cardData.stickers, newSticker],
    });
    toast.success("Sticker added!");
  };

  const clearStickers = () => {
    setCardData({ ...cardData, stickers: [] });
    toast.success("All stickers removed");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-base font-body font-semibold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          Add Decorations ({cardData.stickers.length}/10)
        </Label>
        {cardData.stickers.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearStickers}
            className="text-destructive hover:text-destructive font-body"
          >
            Clear All
          </Button>
        )}
      </div>

      <div className="grid grid-cols-5 sm:grid-cols-7 gap-2">
        {stickers.map((sticker, index) => {
          const Icon = sticker.component;
          return (
            <motion.button
              key={sticker.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.02 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => addSticker(sticker.id, sticker.icon)}
              className="aspect-square rounded-lg border-2 border-border bg-muted/30 hover:border-primary hover:bg-primary/5 flex items-center justify-center transition-all"
              title={`Add ${sticker.id}`}
            >
              <Icon className="w-6 h-6 text-foreground" />
            </motion.button>
          );
        })}
      </div>

      <p className="text-sm text-muted-foreground font-body">
        Click on decorations to add them to your card. They'll appear randomly positioned.
      </p>
    </div>
  );
};
