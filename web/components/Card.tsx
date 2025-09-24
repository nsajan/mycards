import React, { useState, useRef, useCallback } from 'react';
import { X } from 'lucide-react';

interface Card {
  id: string;
  content: string;
  positionX: number;
  positionY: number;
  backgroundColor?: string;
}

interface CardProps {
  card: Card;
  onUpdate: (id: string, updates: Partial<Card>) => void;
  onDelete: (id: string) => void;
}

export const Card: React.FC<CardProps> = ({ card, onUpdate, onDelete }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isEditing, setIsEditing] = useState(false);
  const [tempContent, setTempContent] = useState(card.content);
  const cardRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    // Don't start dragging if clicking on the close button or textarea
    if ((e.target as HTMLElement).closest('.close-button') || 
        (e.target as HTMLElement).tagName === 'TEXTAREA') {
      return;
    }

    const rect = cardRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
      setIsDragging(true);
    }
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;

    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;

    // Update card position immediately for smooth dragging
    if (cardRef.current) {
      cardRef.current.style.left = `${newX}px`;
      cardRef.current.style.top = `${newY}px`;
    }
  }, [isDragging, dragOffset]);

  const handleMouseUp = useCallback((e: MouseEvent) => {
    if (!isDragging) return;

    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;

    // Ensure position doesn't go negative
    const finalX = Math.max(0, newX);
    const finalY = Math.max(0, newY);

    onUpdate(card.id, { positionX: finalX, positionY: finalY });
    setIsDragging(false);
  }, [isDragging, dragOffset, card.id, onUpdate]);

  // Add global mouse event listeners when dragging
  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.userSelect = 'none'; // Prevent text selection while dragging

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.body.style.userSelect = '';
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const handleContentClick = () => {
    setIsEditing(true);
    setTempContent(card.content);
    setTimeout(() => {
      textareaRef.current?.focus();
    }, 0);
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTempContent(e.target.value);
  };

  const handleContentBlur = () => {
    setIsEditing(false);
    if (tempContent !== card.content) {
      onUpdate(card.id, { content: tempContent });
    }
  };

  const handleContentKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Escape') {
      setIsEditing(false);
      setTempContent(card.content);
    } else if (e.key === 'Enter' && e.ctrlKey) {
      handleContentBlur();
    }
  };

  const handleDelete = () => {
    onDelete(card.id);
  };

  const backgroundColor = card.backgroundColor || '#fef3c7'; // Default yellow color

  return (
    <div
      ref={cardRef}
      className={`absolute w-64 min-h-32 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 cursor-move border border-gray-200 ${
        isDragging ? 'z-50 shadow-xl' : 'z-10'
      }`}
      style={{
        left: card.positionX,
        top: card.positionY,
        backgroundColor,
      }}
      onMouseDown={handleMouseDown}
    >
      {/* Close button */}
      <button
        className="close-button absolute top-2 right-2 w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-150 opacity-60 hover:opacity-100"
        onClick={handleDelete}
        title="Delete card"
      >
        <X size={14} className="text-gray-600" />
      </button>

      {/* Content area */}
      <div className="p-4 pr-10">
        {isEditing ? (
          <textarea
            ref={textareaRef}
            value={tempContent}
            onChange={handleContentChange}
            onBlur={handleContentBlur}
            onKeyDown={handleContentKeyDown}
            className="w-full min-h-20 resize-none border-none outline-none bg-transparent text-gray-800 text-sm leading-relaxed"
            placeholder="Take a note..."
            style={{ backgroundColor: 'transparent' }}
          />
        ) : (
          <div
            className="min-h-20 text-gray-800 text-sm leading-relaxed whitespace-pre-wrap cursor-text"
            onClick={handleContentClick}
          >
            {card.content || 'Take a note...'}
          </div>
        )}
      </div>

      {/* Optional: Add a drag handle indicator */}
      <div className="absolute bottom-2 right-2 opacity-30">
        <div className="grid grid-cols-2 gap-0.5">
          <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
          <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
          <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
          <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Card;