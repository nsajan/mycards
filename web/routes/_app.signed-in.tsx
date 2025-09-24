import { useState, useRef, useEffect } from "react";
import { X, Send, LogOut, User, Menu } from "lucide-react";
import { useOutletContext, useNavigate } from "react-router";
import { useFindMany, useAction } from "@gadgetinc/react";
import { api } from "../api";
import type { AuthOutletContext } from "./_app";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import {
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

// SortableCard component
function SortableCard({
  card,
  editingCard,
  editContent,
  setEditContent,
  setEditingCard,
  handleUpdateCard,
  handleDeleteCard,
  handleEditKeyDown,
  editTextareaRef,
  adjustTextareaHeight
}: {
  card: any;
  editingCard: string | null;
  editContent: string;
  setEditContent: (content: string) => void;
  setEditingCard: (id: string | null) => void;
  handleUpdateCard: (id: string, content: string) => void;
  handleDeleteCard: (id: string) => void;
  handleEditKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>, cardId: string) => void;
  editTextareaRef: React.RefObject<HTMLTextAreaElement | null>;
  adjustTextareaHeight: (textarea: HTMLTextAreaElement | null) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group relative rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-lg shadow-2xl hover:shadow-3xl hover:shadow-blue-500/10 hover:-translate-y-1 hover:scale-[1.02] transform-gpu"
    >
      {/* Drag Handle Area with visual indicator */}
      <div
        {...attributes}
        {...listeners}
        className="absolute top-0 left-0 right-8 bottom-0 cursor-grab active:cursor-grabbing group-hover:bg-gradient-to-r group-hover:from-blue-500/5 group-hover:to-purple-500/5 rounded-2xl transition-all duration-300"
        style={{ touchAction: 'none' }}
      />
      {/* Drag indicator dots */}
      <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-30 transition-opacity duration-300">
        <div className="flex flex-col gap-1">
          <div className="w-1 h-1 bg-white rounded-full"></div>
          <div className="w-1 h-1 bg-white rounded-full"></div>
          <div className="w-1 h-1 bg-white rounded-full"></div>
        </div>
      </div>

      {editingCard === card.id ? (
        <div className="p-6">
          <textarea
            ref={editTextareaRef}
            value={editContent}
            onChange={(e) => {
              setEditContent(e.target.value);
              adjustTextareaHeight(e.target);
            }}
            onKeyDown={(e) => handleEditKeyDown(e, card.id)}
            className="w-full resize-none outline-none bg-transparent text-white placeholder-white/50 font-light text-base leading-relaxed selection:bg-blue-500/20"
            style={{ minHeight: "120px" }}
          />
          <div className="mt-5 flex justify-end gap-3">
            <button
              onClick={() => {
                setEditingCard(null);
                setEditContent("");
              }}
              className="px-5 py-2.5 text-sm text-white/60 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 font-light hover:scale-105 active:scale-95"
            >
              Cancel
            </button>
            <button
              onClick={() => handleUpdateCard(card.id, editContent)}
              className="px-5 py-2.5 text-sm bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-300 font-medium shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95"
            >
              Save
            </button>
          </div>
        </div>
      ) : (
        <div
          className="p-6 cursor-pointer min-h-[140px] hover:bg-white/[0.02] rounded-2xl transition-all duration-300"
          onClick={() => {
            setEditingCard(card.id);
            setEditContent(card.content);
          }}
        >
          <p className="text-white/95 whitespace-pre-wrap break-words text-base leading-relaxed font-light selection:bg-blue-500/20">
            {card.content}
          </p>
        </div>
      )}

      {/* Delete Action */}
      {editingCard !== card.id && (
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteCard(card.id);
            }}
            className="p-2.5 hover:bg-red-500/20 rounded-xl transition-all duration-300 z-10 relative hover:scale-110 active:scale-95 group/delete"
          >
            <X size={18} className="text-white/40 group-hover/delete:text-red-400 transition-colors duration-300" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function () {
  const { user } = useOutletContext<AuthOutletContext>();
  const navigate = useNavigate();
  const [newCardContent, setNewCardContent] = useState("");
  const [editingCard, setEditingCard] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const bottomInputRef = useRef<HTMLTextAreaElement>(null);
  const editTextareaRef = useRef<HTMLTextAreaElement>(null);
  const inputContainerRef = useRef<HTMLDivElement>(null);

  // Early return if user is not available (during sign-out or loading)
  if (!user || isSigningOut) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-white/60 text-sm font-light">
          {isSigningOut ? "Signing out..." : "Loading..."}
        </div>
      </div>
    );
  }

  // Dnd sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Fetch user's cards - only if user exists
  const [{ data: cards, fetching, error: cardsError }, refetch] = useFindMany(api.card, {
    filter: { userId: { equals: user.id } },
    sort: [
      { positionY: "Ascending" },
      { positionX: "Ascending" }
    ],
  });

  // Action hooks
  const [, createCard] = useAction(api.card.create);
  const [, updateCard] = useAction(api.card.update);
  const [, deleteCard] = useAction(api.card.delete);
  const [, signOut] = useAction(api.user.signOut);

  // Auto-resize textarea
  const adjustTextareaHeight = (textarea: HTMLTextAreaElement | null) => {
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 150)}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight(bottomInputRef.current);
  }, [newCardContent]);

  useEffect(() => {
    if (editingCard && editTextareaRef.current) {
      editTextareaRef.current.focus();
      adjustTextareaHeight(editTextareaRef.current);
    }
  }, [editingCard]);

  // Set fixed padding to accommodate max input height
  useEffect(() => {
    const mainContent = document.querySelector('.flex-1.overflow-y-auto') as HTMLElement;
    if (mainContent) {
      mainContent.style.paddingBottom = '200px'; // Fixed padding for max input height
    }
  }, []);

  const handleCreateCard = async () => {
    if (!newCardContent.trim() || !user) return;

    try {
      // Create card with grid position
      const existingCards = cards || [];
      const columns = 4; // Number of columns in grid
      const nextPosition = existingCards.length;
      const row = Math.floor(nextPosition / columns);
      const col = nextPosition % columns;

      await createCard({
        content: newCardContent.trim(),
        backgroundColor: "#2d2b28", // Fixed color for all cards
        positionX: col * 250 + 20, // Column-based positioning
        positionY: row * 200 + 20, // Row-based positioning
        user: { _link: user.id },
      });

      setNewCardContent("");
      refetch();
    } catch (error) {
      console.error('Error creating card:', error);
    }
  };

  const handleUpdateCard = async (cardId: string, content: string) => {
    try {
      await updateCard({
        id: cardId,
        content,
      });
      setEditingCard(null);
      setEditContent("");
      refetch();
    } catch (error) {
      console.error('Error updating card:', error);
    }
  };

  const handleDeleteCard = async (cardId: string) => {
    try {
      await deleteCard({ id: cardId });
      refetch();
    } catch (error) {
      console.error('Error deleting card:', error);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleCreateCard();
    }
  };

  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>, cardId: string) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleUpdateCard(cardId, editContent);
    }
    if (e.key === "Escape") {
      setEditingCard(null);
      setEditContent("");
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = cards?.findIndex((card) => card.id === active.id) ?? -1;
      const newIndex = cards?.findIndex((card) => card.id === over.id) ?? -1;

      if (oldIndex !== -1 && newIndex !== -1 && cards) {
        try {
          const newCards = arrayMove(cards, oldIndex, newIndex);

          // Update positions for all cards
          const columns = 4; // Match the grid columns
          const updates = newCards.map((card, index) => {
            const row = Math.floor(index / columns);
            const col = index % columns;
            return updateCard({
              id: card.id,
              positionX: col * 250 + 20,
              positionY: row * 200 + 20,
            });
          });

          await Promise.all(updates);
          refetch();
        } catch (error) {
          console.error('Error updating card positions:', error);
        }
      }
    }
  };

  const handleSignOut = async () => {
    if (!user || isSigningOut) return;
    
    try {
      setIsSigningOut(true);
      await signOut({ id: user.id });
      navigate("/");
    } catch (error) {
      console.error('Error signing out:', error);
      setIsSigningOut(false);
    }
  };

  // Handle errors
  if (cardsError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-red-400 text-sm font-light">Error loading your notes. Please try refreshing the page.</div>
      </div>
    );
  }

  if (fetching && !cards) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-white/60 text-sm font-light">Loading your notes...</div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex flex-col relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
      </div>

      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-30 backdrop-blur-xl bg-slate-950/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-8 py-3">
          <div className="flex items-center justify-between">
            {/* App Name */}
            <h1 className="text-xl font-light text-white tracking-wide">
              MyCards
            </h1>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20 hover:border-white/30"
              >
                <User size={18} className="text-white/70" />
                <span className="text-white/90 font-light text-sm">
                  {user.firstName || user.email}
                </span>
                <Menu size={14} className="text-white/50" />
              </button>

              {/* Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-slate-900/95 backdrop-blur-xl rounded-xl border border-white/20 shadow-2xl">
                  <div className="p-2">
                    <button
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-3 px-3 py-2 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                    >
                      <LogOut size={16} />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area with scroll */}
      <div className="flex-1 overflow-y-auto relative z-10 pt-16">
        <div className="max-w-7xl mx-auto p-8">
          {/* Cards Grid - Drag and Drop */}
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={cards?.map(card => card.id) || []}
              strategy={rectSortingStrategy}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {cards?.map((card) => (
                  <SortableCard
                    key={card.id}
                    card={card}
                    editingCard={editingCard}
                    editContent={editContent}
                    setEditContent={setEditContent}
                    setEditingCard={setEditingCard}
                    handleUpdateCard={handleUpdateCard}
                    handleDeleteCard={handleDeleteCard}
                    handleEditKeyDown={handleEditKeyDown}
                    editTextareaRef={editTextareaRef}
                    adjustTextareaHeight={adjustTextareaHeight}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>

          {/* Empty State */}
          {(!cards || cards.length === 0) && (
            <div className="flex flex-col items-center justify-center py-32">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mb-6 animate-pulse">
                <div className="w-8 h-8 bg-white/20 rounded-lg"></div>
              </div>
              <p className="text-white/70 text-lg mb-3 font-light">No notes yet</p>
              <p className="text-white/50 text-sm font-light max-w-xs text-center leading-relaxed">
                Start typing below to create your first note and organize your thoughts
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Fixed Bottom Input - Modern Style */}
      <div ref={inputContainerRef} className="fixed bottom-0 left-0 right-0 backdrop-blur-2xl bg-slate-950/90 border-t border-white/10 relative z-20">
        <div className="w-full px-8 py-6">
          <div className="w-full max-w-4xl mx-auto">
            <div className="w-full rounded-3xl border border-white/20 hover:border-white/30 transition-all duration-500 flex items-start bg-gradient-to-r from-white/[0.12] to-white/[0.08] backdrop-blur-xl shadow-2xl hover:shadow-3xl hover:shadow-blue-500/10 hover:scale-[1.02] transform-gpu">
              <textarea
                ref={bottomInputRef}
                value={newCardContent}
                onChange={(e) => {
                  setNewCardContent(e.target.value);
                  adjustTextareaHeight(e.target);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type a note..."
                className="flex-1 px-6 py-4 resize-none outline-none bg-transparent text-white placeholder-white/50 text-base leading-relaxed font-light selection:bg-blue-500/20"
                style={{ minHeight: "52px", maxHeight: "150px", lineHeight: "1.6" }}
              />
              <div className="flex items-center px-5">
                <button
                  onClick={handleCreateCard}
                  disabled={!newCardContent.trim()}
                  className="p-4 rounded-2xl transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-purple-500/20 hover:scale-110 active:scale-95 shadow-xl hover:shadow-2xl group"
                  title="Send (Enter)"
                >
                  <Send size={22} className="text-blue-400 group-hover:text-blue-300 transition-colors duration-300" />
                </button>
              </div>
            </div>
            <div className="text-xs text-white/50 mt-3 text-center font-light tracking-wide">
              Press Enter to send • Shift+Enter for new line
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
