import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, X } from "lucide-react";

/**
 * Toast — floating error notification.
 * Auto-dismisses after `duration` ms.
 * Preserves existing weather layout underneath (no layout break).
 */
export default function Toast({ message, onDismiss, duration = 4000 }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onDismiss]);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key="toast"
          id="error-toast"
          role="alert"
          aria-live="assertive"
          className="fixed bottom-6 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm"
          initial={{ opacity: 0, y: 40, x: "-50%" }}
          animate={{ opacity: 1, y: 0,  x: "-50%" }}
          exit={{    opacity: 0, y: 20, x: "-50%" }}
          transition={{ type: "spring", damping: 22, stiffness: 300 }}
        >
          <div className="flex items-start gap-3 px-4 py-3.5 rounded-2xl bg-red-500/20 backdrop-blur-xl border border-red-400/30 shadow-2xl">
            {/* Icon */}
            <AlertCircle
              size={18}
              className="text-red-300 shrink-0 mt-0.5"
            />

            {/* Message */}
            <p className="flex-1 text-white/90 text-sm font-medium leading-snug">
              {message}
            </p>

            {/* Dismiss button */}
            <button
              id="toast-dismiss-btn"
              onClick={onDismiss}
              className="shrink-0 text-white/40 hover:text-white/80 transition-colors p-0.5 min-h-[24px] min-w-[24px] flex items-center justify-center"
              aria-label="Dismiss"
            >
              <X size={14} />
            </button>
          </div>

          {/* Progress bar */}
          <motion.div
            className="absolute bottom-0 left-0 h-0.5 bg-red-400/50 rounded-b-2xl"
            initial={{ width: "100%" }}
            animate={{ width: "0%" }}
            transition={{ duration: duration / 1000, ease: "linear" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
