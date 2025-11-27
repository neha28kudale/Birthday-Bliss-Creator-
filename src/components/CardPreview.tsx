import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Cake, Heart, PartyPopper, Sparkles, Volume2, VolumeX, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CardData } from "@/pages/Index";
import html2canvas from "html2canvas";
import { toast } from "sonner";
import { getFilterClass } from "@/utils/photoFilters";

interface CardPreviewProps {
  cardData: CardData;
  setCardData: (data: CardData) => void;
}

const themeStyles = {
  pastel: {
    bg: "bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200",
    text: "text-purple-900",
    accent: "text-pink-500",
  },
  floral: {
    bg: "bg-gradient-to-br from-rose-300 via-pink-200 to-green-200",
    text: "text-rose-900",
    accent: "text-rose-500",
  },
  neon: {
    bg: "bg-gradient-to-br from-fuchsia-500 via-purple-600 to-cyan-400",
    text: "text-white",
    accent: "text-yellow-300",
  },
  cake: {
    bg: "bg-gradient-to-br from-amber-200 via-orange-200 to-pink-300",
    text: "text-orange-900",
    accent: "text-amber-600",
  },
  elegant: {
    bg: "bg-gradient-to-br from-rose-300 via-amber-200 to-purple-300",
    text: "text-purple-900",
    accent: "text-rose-500",
  },
  sunset: {
    bg: "bg-gradient-to-br from-orange-400 via-pink-400 to-purple-500",
    text: "text-white",
    accent: "text-yellow-200",
  },
  ocean: {
    bg: "bg-gradient-to-br from-blue-300 via-cyan-200 to-teal-300",
    text: "text-blue-900",
    accent: "text-cyan-600",
  },
  forest: {
    bg: "bg-gradient-to-br from-green-300 via-emerald-200 to-lime-300",
    text: "text-green-900",
    accent: "text-emerald-600",
  },
  galaxy: {
    bg: "bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500",
    text: "text-white",
    accent: "text-yellow-300",
  },
  rainbow: {
    bg: "bg-gradient-to-br from-red-300 via-yellow-300 via-green-300 via-blue-300 to-purple-300",
    text: "text-purple-900",
    accent: "text-red-500",
  },
};

// Confetti particle component
const Confetti = () => {
  const colors = ["#ff6b6b", "#4ecdc4", "#45b7d1", "#f9ca24", "#a55eea", "#fd79a8"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  const randomX = Math.random() * 100;
  const randomDelay = Math.random() * 2;
  const randomDuration = 3 + Math.random() * 2;

  return (
    <motion.div
      className="absolute w-2 h-2 rounded-full"
      style={{
        backgroundColor: randomColor,
        left: `${randomX}%`,
        top: "-10px",
      }}
      animate={{
        y: ["0vh", "110vh"],
        rotate: [0, 360 * 3],
        opacity: [1, 1, 0],
      }}
      transition={{
        duration: randomDuration,
        delay: randomDelay,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
};

export const CardPreview = ({ cardData, setCardData }: CardPreviewProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const theme = themeStyles[cardData.theme];
  const photoCount = cardData.photos.length;
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Note: In production, you'd want to host an actual birthday song audio file
    // For now, we'll just toggle the state
    if (cardData.musicEnabled && !isPlaying) {
      setIsPlaying(true);
      toast.success("Music would play here! 🎵");
    } else if (!cardData.musicEnabled && isPlaying) {
      setIsPlaying(false);
    }
  }, [cardData.musicEnabled]);

  const handleDownload = async () => {
    if (!cardRef.current) return;

    try {
      toast.loading("Creating your beautiful card...");
      
      const canvas = await html2canvas(cardRef.current, {
        scale: 3,
        backgroundColor: null,
        logging: false,
        useCORS: true,
        allowTaint: true,
      });

      canvas.toBlob((blob) => {
        if (!blob) return;
        
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = `birthday-card-${cardData.name || "special"}.png`;
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
        
        toast.dismiss();
        toast.success("Card downloaded successfully! 🎉");
      }, "image/png", 1.0);
    } catch (error) {
      console.error("Download failed:", error);
      toast.dismiss();
      toast.error("Failed to download card");
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Birthday Card for ${cardData.name}`,
        text: `Check out this birthday card I made!`,
      }).catch(() => {});
    } else {
      toast.success("Share functionality coming soon!");
    }
  };

  const renderPhotoLayout = () => {
    const filterClass = getFilterClass(cardData.photoFilter);
    
    if (photoCount === 0) return null;

    if (cardData.layout === "classic") {
      if (photoCount === 1) {
        return (
          <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-large mx-auto">
            <img
              src={cardData.photos[0]}
              alt="Birthday person"
              className={`w-full h-full object-cover ${filterClass}`}
            />
          </div>
        );
      }
      if (photoCount >= 2) {
        return (
          <div className="flex gap-3 justify-center flex-wrap">
            {cardData.photos.slice(0, 4).map((photo, i) => (
              <div key={i} className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-white shadow-large">
                <img src={photo} alt={`Photo ${i + 1}`} className={`w-full h-full object-cover ${filterClass}`} />
              </div>
            ))}
          </div>
        );
      }
    }

    if (cardData.layout === "modern") {
      return (
        <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
          {cardData.photos.slice(0, 4).map((photo, i) => (
            <div key={i} className="aspect-square rounded-lg overflow-hidden border-2 border-white shadow-medium">
              <img src={photo} alt={`Photo ${i + 1}`} className={`w-full h-full object-cover ${filterClass}`} />
            </div>
          ))}
        </div>
      );
    }

    if (cardData.layout === "polaroid") {
      return (
        <div className="flex gap-4 justify-center flex-wrap">
          {cardData.photos.slice(0, 3).map((photo, i) => (
            <div key={i} className="bg-white p-3 shadow-large rounded-sm" style={{ transform: `rotate(${(i - 1) * 3}deg)` }}>
              <div className="w-40 h-48 overflow-hidden">
                <img src={photo} alt={`Photo ${i + 1}`} className={`w-full h-full object-cover ${filterClass}`} />
              </div>
              <div className="h-10" />
            </div>
          ))}
        </div>
      );
    }

    if (cardData.layout === "collage") {
      return (
        <div className="grid grid-cols-2 gap-1 max-w-sm mx-auto -rotate-1">
          {cardData.photos.slice(0, 4).map((photo, i) => (
            <div 
              key={i} 
              className="aspect-square overflow-hidden shadow-medium"
              style={{ transform: `rotate(${(i % 2 === 0 ? 1 : -1) * 2}deg)` }}
            >
              <img src={photo} alt={`Photo ${i + 1}`} className={`w-full h-full object-cover ${filterClass}`} />
            </div>
          ))}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-4">
      <Card className="overflow-hidden shadow-large border-2 border-border/60">
        <div ref={cardRef} className={`relative ${theme.bg} p-8 md:p-12 min-h-[600px] flex flex-col justify-center items-center overflow-hidden`}>
          {/* Confetti Animation */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <Confetti key={i} />
            ))}
          </div>

          {/* Floating Decorations */}
          <motion.div
            className="absolute top-8 left-8 z-20"
            animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <PartyPopper className={`w-12 h-12 ${theme.accent} drop-shadow-lg`} />
          </motion.div>
          
          <motion.div
            className="absolute top-12 right-12 z-20"
            animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Sparkles className={`w-10 h-10 ${theme.accent} drop-shadow-lg`} />
          </motion.div>

          <motion.div
            className="absolute bottom-12 left-16 z-20"
            animate={{ y: [0, -12, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            <Heart className={`w-10 h-10 ${theme.accent} drop-shadow-lg`} />
          </motion.div>

          <motion.div
            className="absolute bottom-16 right-8 z-20"
            animate={{ y: [0, -10, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 2.8, repeat: Infinity }}
          >
            <Cake className={`w-12 h-12 ${theme.accent} drop-shadow-lg`} />
          </motion.div>

          {/* User Stickers */}
          <AnimatePresence>
            {cardData.stickers.map((sticker, index) => (
              <motion.div
                key={sticker.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: 1, 
                  opacity: 1,
                  y: [0, -5, 0],
                }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ 
                  scale: { delay: index * 0.1 },
                  y: { duration: 2, repeat: Infinity, delay: index * 0.2 }
                }}
                className="absolute text-4xl drop-shadow-lg z-20"
                style={{ 
                  left: `${sticker.x}%`, 
                  top: `${sticker.y}%`,
                }}
              >
                {sticker.icon}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Card Content */}
          <div className="relative z-10 text-center space-y-6 max-w-2xl w-full">
            {/* Photo Gallery */}
            {photoCount > 0 && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", duration: 0.8 }}
                className="mx-auto mb-6"
              >
                {renderPhotoLayout()}
              </motion.div>
            )}

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <motion.h2 
                className={`font-bold drop-shadow-lg mb-2`}
                style={{
                  fontFamily: cardData.fontFamily,
                  fontSize: `${cardData.fontSize}px`,
                  color: cardData.textColor,
                  textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
                }}
                animate={{ 
                  scale: [1, 1.02, 1],
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Happy Birthday
              </motion.h2>
              {cardData.name && (
                <motion.p
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className={`font-bold drop-shadow-lg`}
                  style={{
                    fontFamily: cardData.fontFamily,
                    fontSize: `${cardData.fontSize * 0.9}px`,
                    color: cardData.textColor,
                    textShadow: "2px 2px 6px rgba(0,0,0,0.3)",
                  }}
                >
                  {cardData.name}!
                </motion.p>
              )}
            </motion.div>

            {/* Message */}
            {cardData.message && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className={`${theme.text} text-lg md:text-xl font-body leading-relaxed px-6 py-6 bg-white/30 backdrop-blur-md rounded-2xl shadow-soft border border-white/40`}
              >
                <p className="drop-shadow-sm">{cardData.message}</p>
              </motion.div>
            )}

            {/* Sparkle decorations */}
            <div className="flex justify-center gap-4 pt-4">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ delay: i * 0.2, duration: 2, repeat: Infinity }}
                >
                  <Sparkles className={`w-6 h-6 ${theme.accent}`} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          onClick={handleDownload}
          disabled={!cardData.name}
          className="h-14 text-lg font-body font-bold shadow-large"
          size="lg"
        >
          <Download className="w-5 h-5 mr-2" />
          Download
        </Button>
        
        <Button
          onClick={handleShare}
          variant="outline"
          disabled={!cardData.name}
          className="h-14 text-lg font-body font-bold"
          size="lg"
        >
          <Share2 className="w-5 h-5 mr-2" />
          Share
        </Button>
      </div>

      {!cardData.name && (
        <p className="text-sm text-muted-foreground text-center font-body">
          Enter a name to enable download and sharing
        </p>
      )}

      {/* Music Toggle */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setCardData({ ...cardData, musicEnabled: !cardData.musicEnabled })}
        className="w-full font-body gap-2"
      >
        {cardData.musicEnabled ? (
          <>
            <Volume2 className="w-4 h-4" />
            Music On 🎵
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4" />
            Enable Birthday Music
          </>
        )}
      </Button>
    </div>
  );
};
