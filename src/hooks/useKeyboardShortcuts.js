import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Global keyboard shortcuts for fast navigation.
 * Supports: g+h (Home), g+c (Cart), g+o (Orders), g+d (Deals), ? (Help modal).
 */
export function useKeyboardShortcuts({ onToggleHelp }) {
  const navigate = useNavigate();
  const pendingKeyRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === '?') {
        e.preventDefault();
        onToggleHelp?.();
        return;
      }

      if (pendingKeyRef.current === 'g') {
        pendingKeyRef.current = null;
        clearTimeout(timerRef.current);
        if (e.key === 'h') navigate('/');
        else if (e.key === 'c') navigate('/cart');
        else if (e.key === 'o') navigate('/orders');
        else if (e.key === 'd') navigate('/deals');
        return;
      }

      if (e.key === 'g') {
        pendingKeyRef.current = 'g';
        timerRef.current = setTimeout(() => {
          pendingKeyRef.current = null;
        }, 800);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      clearTimeout(timerRef.current);
    };
  }, [navigate, onToggleHelp]);
}
