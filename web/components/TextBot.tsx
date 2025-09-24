import React, { useState, useRef, useEffect } from "react";
import { useAction } from "@gadgetinc/react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { api } from "../api";

interface TextBotProps {
  onCardCreated?: () => void;
}

export const TextBot: React.FC<TextBotProps> = ({ onCardCreated }) => {
  const [content, setContent] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [{ data, fetching, error }, createCard] = useAction(api.card.create);

  // Auto-resize textarea
  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [content]);

  // Handle successful card creation
  useEffect(() => {
    if (data && !fetching) {
      setContent("");
      toast.success("Note created successfully!");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
      onCardCreated?.();
    }
  }, [data, fetching, onCardCreated]);

  // Handle errors
  useEffect(() => {
    if (error) {
      toast.error("Failed to create note. Please try again.");
    }
  }, [error]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    
    if (!content.trim() || fetching) return;

    try {
      // Generate more predictable positioning
      const baseX = 100;
      const baseY = 100;
      const offsetRange = 300;
      const positionX = baseX + (Math.random() - 0.5) * offsetRange;
      const positionY = baseY + (Math.random() - 0.5) * offsetRange;

      await createCard({
        content: content.trim(),
        backgroundColor: "#202124", // Default dark background
        positionX: Math.round(positionX * 100) / 100, // Round to 2 decimal places
        positionY: Math.round(positionY * 100) / 100, // Round to 2 decimal places
      });
    } catch (err) {
      console.error("Error creating card:", err);
      toast.error("Failed to create note. Please try again.");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-2xl px-4">
      <div className="bg-zinc-800 border border-zinc-700 rounded-2xl shadow-2xl backdrop-blur-sm">
        <form onSubmit={handleSubmit} className="p-4">
          <div className="flex items-end gap-3">
            <div className="flex-1 relative">
              <Textarea
                ref={textareaRef}
                value={content}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                placeholder="Add a note..."
                disabled={fetching}
                className="min-h-12 max-h-32 resize-none bg-transparent border-0 text-zinc-100 placeholder:text-zinc-400 focus:ring-0 focus:border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-base leading-relaxed p-3"
                style={{ 
                  height: "auto",
                  minHeight: "48px"
                }}
              />
            </div>
            
            <Button
              type="submit"
              size="sm"
              disabled={!content.trim() || fetching}
              className="mb-1 h-10 w-10 rounded-full bg-yellow-600 hover:bg-yellow-700 disabled:bg-zinc-600 disabled:opacity-50 transition-all duration-200 flex items-center justify-center"
            >
              {fetching ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
        </form>
        
        {/* Bot indicator */}
        <div className="px-4 pb-3">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            Press Enter to send, Shift+Enter for new line
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextBot;