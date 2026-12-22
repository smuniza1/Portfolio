import { useRef, useState } from "react";

// how far (in px) a finger has to travel sideways before it counts as a swipe
const SWIPE_DISTANCE = 50;

/**
 * Swipe left/right on a phone to move through the full-size image viewer.
 * The picture follows your finger while you drag, then snaps to the next
 * (or previous) image, or springs back if the swipe was too short.
 *
 *   const { swipeHandlers, swipeStyle } = useLightboxSwipe({ onPrev, onNext, enabled });
 *   <div className="…-lightbox" {...swipeHandlers}>
 *     <img style={swipeStyle} … />
 */
export default function useLightboxSwipe({ onPrev, onNext, enabled = true }) {
  const start = useRef(null); // { x, y } where the finger went down
  const horizontal = useRef(false); // true once the drag is clearly sideways
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);

  const reset = () => {
    start.current = null;
    horizontal.current = false;
    setDragging(false);
    setOffset(0);
  };

  const onTouchStart = (e) => {
    if (!enabled || e.touches.length !== 1) return;
    start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    horizontal.current = false;
  };

  const onTouchMove = (e) => {
    if (!start.current) return;
    const dx = e.touches[0].clientX - start.current.x;
    const dy = e.touches[0].clientY - start.current.y;

    // decide once whether this is a sideways swipe (ignore mostly-vertical drags)
    if (!horizontal.current) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        start.current = null;
        return;
      }
      horizontal.current = true;
      setDragging(true);
    }
    setOffset(dx);
  };

  const onTouchEnd = (e) => {
    if (!start.current || !horizontal.current) {
      start.current = null;
      return;
    }
    const dx = offset;
    // a swipe shouldn't also count as a tap (which would close the viewer)
    if (e.cancelable) e.preventDefault();
    reset();
    if (dx <= -SWIPE_DISTANCE) onNext();
    else if (dx >= SWIPE_DISTANCE) onPrev();
  };

  return {
    swipeHandlers: enabled
      ? { onTouchStart, onTouchMove, onTouchEnd, onTouchCancel: reset }
      : {},
    swipeStyle: {
      transform: offset ? `translateX(${offset}px)` : undefined,
      opacity: offset ? Math.max(0.5, 1 - Math.abs(offset) / 600) : undefined,
      transition: dragging ? "none" : "transform 200ms ease-out, opacity 200ms ease-out",
      touchAction: "pan-y pinch-zoom",
    },
  };
}
