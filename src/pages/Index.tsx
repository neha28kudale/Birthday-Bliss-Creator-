import { useState } from "react";
import { CardPreview } from "@/components/CardPreview";
import { CardForm } from "@/components/CardForm";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export type CardTheme = "pastel" | "floral" | "neon" | "cake" | "elegant" | "sunset" | "ocean" | "forest" | "galaxy" | "rainbow";
export type Relation = "friend" | "best friend" | "mother" | "father" | "sibling" | "partner" | "colleague" | "grandparent" | "child" | "cousin" | "aunt" | "uncle" | "teacher" | "boss" | "neighbor";
export type CardLayout = "classic" | "modern" | "polaroid" | "collage";
export type PhotoFilter = "none" | "vintage" | "bw" | "warm" | "cool" | "vibrant";

export interface CardData {
  name: string;
  relation: Relation;
  photos: string[];
  theme: CardTheme;
  message: string;
  layout: CardLayout;
  photoFilter: PhotoFilter;
  fontFamily: string;
  fontSize: number;
  textColor: string;
  stickers: { id: string; icon: string; x: number; y: number }[];
  musicEnabled: boolean;
}

const Index = () => {
  const [cardData, setCardData] = useState<CardData>({
    name: "",
    relation: "friend",
    photos: [],
    theme: "elegant",
    message: "",
    layout: "classic",
    photoFilter: "none",
    fontFamily: "Playfair Display",
    fontSize: 48,
    textColor: "#1a1a1a",
    stickers: [],
    musicEnabled: false,
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-8 px-4 text-center border-b border-border/40"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 mb-4"
          >
            <Sparkles className="w-8 h-8 text-primary" />
            <h1 className="text-5xl md:text-6xl font-display font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Birthday Card Generator
            </h1>
            <Sparkles className="w-8 h-8 text-accent" />
          </motion.div>
          <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto">
            Create beautiful, personalized birthday cards in seconds. Choose a theme, add a photo, and download your masterpiece.
          </p>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <CardForm cardData={cardData} setCardData={setCardData} />
          </motion.div>

          {/* Preview Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:sticky lg:top-8 h-fit"
          >
            <CardPreview cardData={cardData} setCardData={setCardData} />
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-muted-foreground font-body border-t border-border/40 mt-16">
        <p>Made By Neha Kudale❤️ for celebrating your special moments</p>
      </footer>
    </div>
  );
};

export default Index;
