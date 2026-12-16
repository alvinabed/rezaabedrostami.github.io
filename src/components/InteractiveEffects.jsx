import { useEffect, useRef } from "react";

function InteractiveEffects() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );

    const cursor = cursorRef.current;

    let activeCard = null;
    let cardRect = null;
    let frameId = null;
    let latestEvent = null;

    function resetCard() {
      if (!activeCard) return;

      activeCard.style.removeProperty("--tilt-axis-x");
      activeCard.style.removeProperty("--tilt-axis-y");
      activeCard.style.removeProperty("--tilt-angle");
      activeCard.style.removeProperty("--spot-x");
      activeCard.style.removeProperty("--spot-y");

      activeCard.removeAttribute("data-tilting");

      activeCard = null;
      cardRect = null;
    }

    function hideEffects() {
      resetCard();

      if (cursor) {
        cursor.removeAttribute("data-visible");
        cursor.removeAttribute("data-interactive");
      }
    }

    function updateEffects() {
      frameId = null;

      if (!latestEvent || !cursor) return;

      const event = latestEvent;

      if (
        !mediaQuery.matches ||
        event.pointerType !== "mouse" ||
        document.querySelector(".developer-background.is-paused")
      ) {
        hideEffects();
        return;
      }

      const { clientX, clientY, target } = event;

      if (!(target instanceof Element)) return;

      /* Custom cursor */

      cursor.style.transform =
        `translate3d(${clientX}px, ${clientY}px, 0)`;

      cursor.setAttribute("data-visible", "true");

      const interactiveElement = target.closest(
        "a, button, input, textarea, select, [role='button']"
      );

      cursor.setAttribute(
        "data-interactive",
        interactiveElement ? "true" : "false"
      );

      /* Find current tilt card */

      const nextCard = target.closest(".tilt-card");

      if (nextCard !== activeCard) {
        resetCard();

        if (nextCard) {
          activeCard = nextCard;
          cardRect = nextCard.getBoundingClientRect();
        }
      }

      if (!activeCard || !cardRect) return;

      if (!cardRect.width || !cardRect.height) return;

      const x = Math.max(
        0,
        Math.min(
          1,
          (clientX - cardRect.left) / cardRect.width
        )
      );

      const y = Math.max(
        0,
        Math.min(
          1,
          (clientY - cardRect.top) / cardRect.height
        )
      );

      const offsetX = (x - 0.5) * 2;
      const offsetY = (y - 0.5) * 2;

      const distance = Math.min(
        Math.hypot(offsetX, offsetY),
        1
      );

      /* Maximum rotation: 7 degrees */

      activeCard.style.setProperty(
        "--tilt-axis-x",
        distance > 0.001 ? -offsetY : 1
      );

      activeCard.style.setProperty(
        "--tilt-axis-y",
        distance > 0.001 ? offsetX : 0
      );

      activeCard.style.setProperty(
        "--tilt-angle",
        `${distance * 3}deg`
      );

      /* Dynamic spotlight position */

      activeCard.style.setProperty(
        "--spot-x",
        `${x * 100}%`
      );

      activeCard.style.setProperty(
        "--spot-y",
        `${y * 100}%`
      );

      activeCard.setAttribute("data-tilting", "true");
    }

    function handlePointerMove(event) {
      latestEvent = event;

      if (frameId === null) {
        frameId = requestAnimationFrame(updateEffects);
      }
    }

    function handlePointerOut(event) {
      if (!event.relatedTarget) {
        latestEvent = null;
        hideEffects();
      }
    }

    function handleScroll() {
      latestEvent = null;
      resetCard();
    }

    window.addEventListener(
      "pointermove",
      handlePointerMove,
      { passive: true }
    );

    window.addEventListener(
      "pointerout",
      handlePointerOut
    );

    window.addEventListener("blur", hideEffects);

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    window.addEventListener("resize", hideEffects);

    mediaQuery.addEventListener("change", hideEffects);

    return () => {
      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      window.removeEventListener(
        "pointerout",
        handlePointerOut
      );

      window.removeEventListener("blur", hideEffects);

      window.removeEventListener("scroll", handleScroll);

      window.removeEventListener("resize", hideEffects);

      mediaQuery.removeEventListener(
        "change",
        hideEffects
      );

      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }

      hideEffects();
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="galaxy-cursor"
      aria-hidden="true"
    >
      <div className="galaxy-cursor-ring" />
      <div className="galaxy-cursor-glow" />
    </div>
  );
}

export default InteractiveEffects;