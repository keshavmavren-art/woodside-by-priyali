import React from 'react';
import { ArrowRight, Bookmark, Trash2, X } from 'lucide-react';
import type { Product } from '../types';

interface MoodboardDrawerProps {
  open: boolean;
  items: Product[];
  onClose: () => void;
  onRemove: (id: number) => void;
  onProceedToQuote: () => void;
}

export function MoodboardDrawer({ open, items, onClose, onRemove, onProceedToQuote }: MoodboardDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex justify-end" onClick={onClose}>
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full bg-[#11241B] border-l hairline rounded-l-3xl flex flex-col justify-between p-6 overflow-y-auto shadow-2xl"
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b hairline">
            <div className="flex items-center gap-2.5">
              <Bookmark className="w-4 h-4 text-[#C8A45D]" />
              <h3 className="font-display text-xl text-[#F4EFE3]">Project Shortlist ({items.length})</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close shortlist drawer"
              className="p-2 rounded-full border hairline text-[#E5C98B] hover:bg-[#1D3A2B]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-lg text-[#E5C98B]">Your Project Shortlist is Empty</p>
              <p className="text-xs text-[#B4C0B7] mt-2 leading-relaxed">
                Click the bookmark button on any commercial system, modular kitchen, wardrobe, or seating fixture to
                bundle specifications into your B2B quote request.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {items.map((item) => (
                <div key={item.id} className="p-3 rounded-2xl bg-[#162E22] border hairline-soft flex items-center gap-3">
                  <img
                    src={item.image_url}
                    alt={`${item.title} — WoodSide by Priyali (Woodside Habitat) Sector 104 Gurugram`}
                    loading="lazy"
                    className="w-16 h-16 rounded-xl object-cover border hairline shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] tracking-[0.2em] uppercase text-[#C8A45D]">{item.category}</p>
                    <p className="font-display text-sm text-[#F4EFE3] truncate">{item.title}</p>
                    <p className="text-xs text-[#B4C0B7] mt-0.5">{item.price_label}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label="Remove item"
                    className="p-2 rounded-full text-[#B4C0B7] hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-5 border-t hairline mt-6">
          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => {
              onClose();
              onProceedToQuote();
            }}
            className="btn btn-gold w-full disabled:opacity-40"
          >
            Attach Shortlist &amp; Request Quote <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>
    </div>
  );
}
