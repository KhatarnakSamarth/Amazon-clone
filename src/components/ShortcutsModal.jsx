import React, { useEffect } from 'react';
import { Keyboard, X } from 'lucide-react';

const SHORTCUTS = [
  { keys: ['/'], desc: 'Focus search bar' },
  { keys: ['g', 'h'], desc: 'Go to Home' },
  { keys: ['g', 'c'], desc: 'Go to Shopping Cart' },
  { keys: ['g', 'o'], desc: 'Go to Orders' },
  { keys: ['g', 'd'], desc: "Go to Today's Deals" },
  { keys: ['?'], desc: 'Toggle shortcuts help' },
  { keys: ['Esc'], desc: 'Close active modal or drawer' },
];

const ShortcutsModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortcuts-modal-title"
    >
      <div
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-gray-200 pb-3">
          <h2
            id="shortcuts-modal-title"
            className="flex items-center gap-2 text-base font-bold text-[#0f1111]"
          >
            <Keyboard className="w-5 h-5 text-[#007185]" />
            Keyboard Shortcuts
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortcuts dialog"
            className="rounded-full p-1 text-gray-500 hover:bg-gray-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ul className="mt-4 divide-y divide-gray-100 text-sm">
          {SHORTCUTS.map((s) => (
            <li key={s.desc} className="flex items-center justify-between py-2.5">
              <span className="text-gray-700">{s.desc}</span>
              <div className="flex items-center gap-1">
                {s.keys.map((k) => (
                  <kbd
                    key={k}
                    className="rounded border border-gray-300 bg-gray-100 px-2 py-0.5 text-xs font-semibold text-[#0f1111]"
                  >
                    {k}
                  </kbd>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ShortcutsModal;
