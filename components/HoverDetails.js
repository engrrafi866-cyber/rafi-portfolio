"use client";

export default function HoverDetails({ children, className, ...props }) {
  function handlePointerEnter(event) {
    const { currentTarget, pointerType } = event;
    if (pointerType !== "mouse") return;

    const groupName = currentTarget.getAttribute("name");
    if (groupName) {
      currentTarget.parentElement?.querySelectorAll("details[open]").forEach((item) => {
        if (item !== currentTarget && item.getAttribute("name") === groupName) item.open = false;
      });
    }

    currentTarget.open = true;
  }

  function handlePointerLeave(event) {
    if (event.pointerType === "mouse") event.currentTarget.open = false;
  }

  return (
    <details
      {...props}
      className={className}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </details>
  );
}
