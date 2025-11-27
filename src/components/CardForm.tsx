import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThemeSelector } from "@/components/ThemeSelector";
import { PhotoUpload } from "@/components/PhotoUpload";
import { MessageEditor } from "@/components/MessageEditor";
import { TextCustomizer } from "@/components/TextCustomizer";
import { LayoutSelector } from "@/components/LayoutSelector";
import { StickerPanel } from "@/components/StickerPanel";
import { CardData, Relation } from "@/pages/Index";
import { getPersonalizedMessage } from "@/utils/messageGenerator";
import { useEffect } from "react";
import { Sparkles } from "lucide-react";

interface CardFormProps {
  cardData: CardData;
  setCardData: (data: CardData) => void;
}

export const CardForm = ({ cardData, setCardData }: CardFormProps) => {
  // Generate message when name or relation changes
  useEffect(() => {
    if (cardData.name && !cardData.message) {
      const message = getPersonalizedMessage(cardData.name, cardData.relation);
      setCardData({ ...cardData, message });
    }
  }, [cardData.name, cardData.relation]);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardData({ ...cardData, name: e.target.value });
  };

  const handleRelationChange = (value: Relation) => {
    const message = getPersonalizedMessage(cardData.name, value);
    setCardData({ ...cardData, relation: value, message });
  };

  const handlePhotosChange = (photos: string[]) => {
    setCardData({ ...cardData, photos });
  };

  return (
    <Card className="shadow-medium border-border/60 bg-card/95 backdrop-blur-sm">
      <CardHeader className="border-b border-border/40">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" />
          <CardTitle className="text-3xl font-display">Customize Your Card</CardTitle>
        </div>
        <CardDescription className="text-base font-body">
          Design a beautiful, personalized birthday card
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <Tabs defaultValue="basic" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 gap-2">
            <TabsTrigger value="basic" className="font-body font-semibold">Basic</TabsTrigger>
            <TabsTrigger value="style" className="font-body font-semibold">Style</TabsTrigger>
            <TabsTrigger value="message" className="font-body font-semibold">Message</TabsTrigger>
            <TabsTrigger value="decor" className="font-body font-semibold">Decor</TabsTrigger>
          </TabsList>

          {/* Basic Tab */}
          <TabsContent value="basic" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              <Label htmlFor="name" className="text-base font-body font-semibold">
                Birthday Person's Name
              </Label>
              <Input
                id="name"
                placeholder="Enter their name..."
                value={cardData.name}
                onChange={handleNameChange}
                className="text-lg font-body h-12"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-2"
            >
              <Label htmlFor="relation" className="text-base font-body font-semibold">
                Your Relationship
              </Label>
              <Select value={cardData.relation} onValueChange={handleRelationChange}>
                <SelectTrigger id="relation" className="text-lg font-body h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="friend">Friend</SelectItem>
                  <SelectItem value="best friend">Best Friend</SelectItem>
                  <SelectItem value="partner">Partner</SelectItem>
                  <SelectItem value="mother">Mother</SelectItem>
                  <SelectItem value="father">Father</SelectItem>
                  <SelectItem value="sibling">Sibling</SelectItem>
                  <SelectItem value="grandparent">Grandparent</SelectItem>
                  <SelectItem value="child">Child</SelectItem>
                  <SelectItem value="cousin">Cousin</SelectItem>
                  <SelectItem value="aunt">Aunt</SelectItem>
                  <SelectItem value="uncle">Uncle</SelectItem>
                  <SelectItem value="colleague">Colleague</SelectItem>
                  <SelectItem value="boss">Boss</SelectItem>
                  <SelectItem value="teacher">Teacher</SelectItem>
                  <SelectItem value="neighbor">Neighbor</SelectItem>
                </SelectContent>
              </Select>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-2"
            >
              <Label className="text-base font-body font-semibold">
                Add Photos (0-4)
              </Label>
              <PhotoUpload 
                photos={cardData.photos} 
                onPhotosChange={handlePhotosChange}
                photoFilter={cardData.photoFilter}
                onFilterChange={(filter) => setCardData({ ...cardData, photoFilter: filter })}
              />
            </motion.div>
          </TabsContent>

          {/* Style Tab */}
          <TabsContent value="style" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              <Label className="text-base font-body font-semibold">
                Choose Theme
              </Label>
              <ThemeSelector
                selectedTheme={cardData.theme}
                onThemeChange={(theme) => setCardData({ ...cardData, theme })}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-2"
            >
              <Label className="text-base font-body font-semibold">
                Card Layout
              </Label>
              <LayoutSelector
                selectedLayout={cardData.layout}
                onLayoutChange={(layout) => setCardData({ ...cardData, layout })}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <TextCustomizer cardData={cardData} setCardData={setCardData} />
            </motion.div>
          </TabsContent>

          {/* Message Tab */}
          <TabsContent value="message" className="space-y-4">
            <MessageEditor cardData={cardData} setCardData={setCardData} />
          </TabsContent>

          {/* Decoration Tab */}
          <TabsContent value="decor" className="space-y-4">
            <StickerPanel cardData={cardData} setCardData={setCardData} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
