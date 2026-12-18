"use client";

import { useRef } from "react";

export default function HoverDetails({ children, className, ...props }) {
  const closeTimer = useRef(null);

  function cancelClose() {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function handlePointerEnter(event) {
    const { currentTarget, pointerType } = event;
    if (pointerType !== "mouse") return;

    cancelClose();

    const groupName = currentTarget.getAttribute("name");
    if (groupName) {
      currentTarget.parentElement?.querySelectorAll("details[open]").forEach((item) => {
        if (item !== currentTarget && item.getAttribute("name") === groupName) item.open = false;
      });
    }

    currentTarget.open = true;
  }

  function handlePointerMove(event) {
    if (event.pointerType === "mouse") cancelClose();
  }

  function handlePointerLeave(event) {
    if (event.pointerType !== "mouse") return;

    const { currentTarget, relatedTarget } = event;
    if (relatedTarget instanceof Node && currentTarget.contains(relatedTarget)) return;

    cancelClose();
    closeTimer.current = window.setTimeout(() => {
      currentTarget.open = false;
      closeTimer.current = null;
    }, 500);
  }

  return (
    <details
      {...props}
      className={className}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </details>
  );
}
