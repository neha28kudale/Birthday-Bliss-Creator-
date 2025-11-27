import { CardData } from "@/pages/Index";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RefreshCw, Sparkles } from "lucide-react";
import { getPersonalizedMessage } from "@/utils/messageGenerator";
import { toast } from "sonner";

interface MessageEditorProps {
  cardData: CardData;
  setCardData: (data: CardData) => void;
}

export const MessageEditor = ({ cardData, setCardData }: MessageEditorProps) => {
  const handleRegenerateMessage = () => {
    if (!cardData.name) {
      toast.error("Please enter a name first");
      return;
    }
    const newMessage = getPersonalizedMessage(cardData.name, cardData.relation);
    setCardData({ ...cardData, message: newMessage });
    toast.success("Message regenerated!");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-base font-body font-semibold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          Birthday Message
        </Label>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRegenerateMessage}
          className="gap-2 font-body"
        >
          <RefreshCw className="w-4 h-4" />
          Regenerate
        </Button>
      </div>
      
      <Textarea
        value={cardData.message}
        onChange={(e) => setCardData({ ...cardData, message: e.target.value })}
        placeholder="Write your personalized birthday message..."
        className="min-h-[200px] text-base font-body leading-relaxed resize-none"
      />
      
      <p className="text-sm text-muted-foreground font-body">
        Edit the message or click regenerate for a new one
      </p>
    </div>
  );
};
