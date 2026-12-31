import { useCallback, useLayoutEffect, useRef, useState } from "react";

const Slide = { duration: 400, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };

// The clicked plate goes down at once, as if pressed into the water, and comes back up
// slowly. It uses translate and scale because transform is taken by the floating
const Sink = [
  { translate: "0 0", scale: 1, easing: "ease-out" },
  { translate: "0 5px", scale: 0.98, offset: 0.2, easing: Slide.easing },
  { translate: "0 0", scale: 1 },
];

// Keeps which question is open. When it changes, the elements marked with data-slide
// slide from their old position to the new one. They move with transform because
// animating the height would redraw all the SVGs on every frame
export function useOpenFaq() {
  const [openFaqId, setOpenFaqId] = useState<number | null>(null);
  const containerRef = useRef<HTMLElement>(null);
  const clicked = useRef<HTMLElement | null>(null);
  const oldTops = useRef(new Map<HTMLElement, number>());
  const animations = useRef<Animation[]>([]);

  const toggleFaq = useCallback((id: number, question: HTMLElement) => {
    const elements =
      containerRef.current?.querySelectorAll<HTMLElement>("[data-slide]") ?? [];
    clicked.current = question;
    oldTops.current = new Map(
      Array.from(elements, (element) => [element, topOf(element)]),
    );
    setOpenFaqId((openId) => (openId === id ? null : id));
  }, []);

  useLayoutEffect(() => {
    const question = clicked.current;
    if (!question) return;

    animations.current.forEach((animation) => animation.cancel());
    animations.current = [];

    // The clicked question stays still, even if a long answer above it closes
    const oldTop = oldTops.current.get(question) ?? topOf(question);
    window.scrollBy({ top: topOf(question) - oldTop, behavior: "instant" });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    question.firstElementChild?.animate(Sink, 600);

    const moves = Array.from(oldTops.current).map(([element, top]) => {
      const newTop = topOf(element);
      const isSeen = Math.min(top, newTop) < window.innerHeight;
      return { element, distance: isSeen ? top - newTop : 0 };
    });
    animations.current = moves
      .filter(({ distance }) => Math.abs(distance) > 1)
      .map(({ element, distance }) =>
        element.animate(
          { transform: [`translateY(${distance}px)`, "translateY(0)"] },
          Slide,
        ),
      );
  }, [openFaqId]);

  return { containerRef, openFaqId, toggleFaq };
}

const topOf = (element: HTMLElement) => element.getBoundingClientRect().top;
