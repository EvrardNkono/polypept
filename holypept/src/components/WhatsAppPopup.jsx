import { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function WhatsAppPopup() {
  const { whatsappNumber } = useStore();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  const number = (whatsappNumber || '').replace(/\D/g, '');

  const sendMessage = () => {
    if (!number) {
      alert('WhatsApp number is not configured.');
      return;
    }
    const text = encodeURIComponent(
      message.trim() || 'Hello PolyPEPT, I have a question about your products.'
    );
    window.open(`https://wa.me/${number}?text=${text}`, '_blank');
    setOpen(false);
    setMessage('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 sm:w-80 bg-white rounded-2xl border border-brand-border shadow-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-brand-text">Chat on WhatsApp</h3>
            <button
              onClick={() => setOpen(false)}
              className="text-brand-muted hover:text-brand-red text-lg leading-none"
              aria-label="Close"
            >
              ×
            </button>
          </div>
          <p className="text-xs text-brand-muted mb-3">
            We usually reply within a few minutes.
          </p>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message…"
            className="w-full px-3 py-2 rounded-xl border border-brand-border bg-brand-ivory text-sm outline-none focus:border-brand-green resize-none"
          />
          <button
            onClick={sendMessage}
            className="mt-3 w-full py-2.5 rounded-full bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition"
          >
            Send on WhatsApp
          </button>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open WhatsApp chat"
        className="w-14 h-14 rounded-full bg-green-600 text-white flex items-center justify-center shadow-xl hover:bg-green-700 transition"
      >
        {/* Icône WhatsApp */}
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.6 4.47 1.74 6.42L3.2 28.8l6.57-1.72a12.75 12.75 0 0 0 6.23 1.6h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.63-3.75-9.05a12.72 12.72 0 0 0-9.05-3.63zm0 23.2h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.4a10.58 10.58 0 0 1-1.62-5.62c0-5.86 4.77-10.63 10.63-10.63 2.84 0 5.5 1.11 7.5 3.12a10.55 10.55 0 0 1 3.11 7.51c0 5.86-4.77 10.63-10.63 10.63zm5.83-7.96c-.32-.16-1.9-.94-2.2-1.05-.29-.11-.5-.16-.71.16-.21.32-.82 1.05-1 1.26-.18.21-.37.24-.69.08-.32-.16-1.36-.5-2.59-1.6-.96-.86-1.6-1.92-1.79-2.24-.18-.32-.02-.5.14-.66.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.97-2.34-.26-.61-.52-.53-.71-.54l-.61-.01c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </button>
    </div>
  );
}