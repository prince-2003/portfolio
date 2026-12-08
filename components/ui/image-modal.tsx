"use client";

import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useCloseOnBack } from "@/components/editorial/useCloseOnBack";
import {
  useCallback,
  useEffect,
  useId,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";

interface ImageModalProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  /** Intrinsic size; lets the browser reserve space before the image loads. */
  width?: number;
  height?: number;
  /** Load immediately instead of lazily (e.g. for the first visible image). */
  priority?: boolean;
}

const subscribeNoop = () => () => {};

export default function ImageModal({
  src,
  alt,
  title,
  className,
  width,
  height,
  priority = false,
}: ImageModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  // The portal target only exists in the browser. This is false on the
  // server and during hydration, so both renders match.
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const id = useId();
  // Phone back button closes the zoomed image rather than leaving the post.
  const close = useCallback(() => setIsOpen(false), []);
  useCloseOnBack(isOpen, close);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <MotionConfig
      transition={{ type: "spring", stiffness: 550, damping: 35, mass: 0.6 }}
    >
      <motion.img
        src={src}
        alt={alt}
        title={title}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        layoutId={id}
        className={cn(
          "cursor-zoom-in block h-auto rounded-sm border my-6 w-full max-w-4xl mx-auto",
          className
        )}
        onClick={() => setIsOpen(true)}
        whileTap={{ scale: 0.98, transition: { duration: 0.15 } }}
      />

      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                role="dialog"
                aria-modal="true"
                aria-label="Image modal"
              >
                <motion.div
                  className="absolute inset-0 bg-black/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  onClick={(e) => {
                    if (e.target === e.currentTarget) setIsOpen(false);
                  }}
                />
                <div className="relative z-10 flex items-center justify-center max-w-6xl max-h-full pointer-events-none">
                  <div className="pointer-events-auto relative">
                    <motion.button
                      type="button"
                      className="absolute -top-10 right-0 p-1 rounded-sm bg-black/50 text-white hover:bg-black/70 transition-colors"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{
                        scale: 1,
                        opacity: 1,
                        transition: { delay: 0.1 },
                      }}
                      exit={{ opacity: 0, transition: { duration: 0.05 } }}
                      transition={{ duration: 0.1 }}
                      onClick={() => setIsOpen(false)}
                      aria-label="Close"
                    >
                      <X className="w-6 h-6" />
                    </motion.button>
                    <motion.img
                      layoutId={id}
                      src={src}
                      alt={alt}
                      width={width}
                      height={height}
                      decoding="async"
                      className="bg-sidebar w-full h-auto max-h-[85vh] object-contain rounded-sm shadow-2xl cursor-zoom-out"
                      onClick={() => setIsOpen(false)}
                    />
                  </div>
                </div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </MotionConfig>
  );
}
