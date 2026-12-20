import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const AuthModal = () => {
  const { isAuthModalOpen, closeAuthModal, signIn } = useAuth();
  const { showToast } = useToast();
  const [mode, setMode] = useState('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (!isAuthModalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeAuthModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAuthModalOpen, closeAuthModal]);

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    const profile = signIn({ name, email });
    showToast(`Welcome, ${profile.name}!`, 'success');
    setName('');
    setEmail('');
    setPassword('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[1px]"
      onClick={closeAuthModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div
        className="relative w-full max-w-sm rounded-lg bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label="Close sign in dialog"
          className="absolute right-3 top-3 rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-800 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 id="auth-modal-title" className="text-2xl font-medium text-[#0f1111]">
          {mode === 'signin' ? 'Sign in' : 'Create account'}
        </h2>
        <p className="mt-1 text-xs text-gray-500">
          Demo authentication stored locally in your browser.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-semibold text-[#0f1111] mb-1">
                Your name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="First and last name"
                className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#e77600] focus:outline-none focus:ring-2 focus:ring-[#e77600]/30"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#0f1111] mb-1">
              Email address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#e77600] focus:outline-none focus:ring-2 focus:ring-[#e77600]/30"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0f1111] mb-1">
              Password
            </label>
            <input
              type="password"
              required
              minLength={4}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 4 characters"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#e77600] focus:outline-none focus:ring-2 focus:ring-[#e77600]/30"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#ffd814] hover:bg-[#f7ca00] py-2 text-sm font-medium text-[#0f1111] shadow-sm transition cursor-pointer"
          >
            {mode === 'signin' ? 'Sign in' : 'Create your account'}
          </button>
        </form>

        <div className="mt-5 border-t border-gray-200 pt-4 text-center text-xs text-gray-600">
          {mode === 'signin' ? (
            <>
              New to Amazon?{' '}
              <button
                type="button"
                onClick={() => setMode('signup')}
                className="font-medium text-[#007185] hover:text-[#c45500] hover:underline cursor-pointer"
              >
                Create your account
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setMode('signin')}
                className="font-medium text-[#007185] hover:text-[#c45500] hover:underline cursor-pointer"
              >
                Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
