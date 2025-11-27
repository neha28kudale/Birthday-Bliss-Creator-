import { CardLayout } from "@/pages/Index";
import { motion } from "framer-motion";
import { Check, LayoutGrid, LayoutTemplate, ImageIcon, Grid2X2 } from "lucide-react";

interface LayoutSelectorProps {
  selectedLayout: CardLayout;
  onLayoutChange: (layout: CardLayout) => void;
}

const layouts = [
  {
    id: "classic" as CardLayout,
    name: "Classic",
    icon: LayoutTemplate,
    description: "Traditional layout",
  },
  {
    id: "modern" as CardLayout,
    name: "Modern",
    icon: LayoutGrid,
    description: "Clean & minimal",
  },
  {
    id: "polaroid" as CardLayout,
    name: "Polaroid",
    icon: ImageIcon,
    description: "Photo-focused",
  },
  {
    id: "collage" as CardLayout,
    name: "Collage",
    icon: Grid2X2,
    description: "Multi-photo",
  },
];

export const LayoutSelector = ({ selectedLayout, onLayoutChange }: LayoutSelectorProps) => {
  return (
    <div className="grid grid-cols-2 gap-3">
      {layouts.map((layout, index) => {
        const Icon = layout.icon;
        return (
          <motion.button
            key={layout.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onLayoutChange(layout.id)}
            className={`relative p-4 rounded-xl border-2 transition-all ${
              selectedLayout === layout.id
                ? "border-primary bg-primary/5 shadow-medium"
                : "border-border bg-muted/30 hover:border-primary/50"
            }`}
          >
            <div className="flex flex-col items-center gap-2">
              <Icon className={`w-8 h-8 ${selectedLayout === layout.id ? "text-primary" : "text-muted-foreground"}`} />
              <div className="text-center">
                <p className="font-body font-bold text-sm">{layout.name}</p>
                <p className="font-body text-xs text-muted-foreground">{layout.description}</p>
              </div>
            </div>
            {selectedLayout === layout.id && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-2 right-2 bg-primary rounded-full p-1"
              >
                <Check className="w-3 h-3 text-primary-foreground" />
              </motion.div>
            )}
          </motion.button>
        );
      })}
    </div>
  );
};
