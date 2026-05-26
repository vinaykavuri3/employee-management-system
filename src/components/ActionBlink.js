import React, { useEffect, useRef, useState } from "react";

/**
 * Wraps a button-like element and triggers a short blink when clicked.
 * Usage:
 *   <ActionBlink onClick={...}>Add Employee</ActionBlink>
 */
function ActionBlink({ onClick, children, className = "" }) {
  const [blink, setBlink] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleClick = async (e) => {
    setBlink(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setBlink(false), 450);

    if (onClick) {
      await onClick(e);
    }
  };

  return (
    <span
      className={`action-blink ${blink ? "action-blink--active" : ""} ${className}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleClick(e);
      }}
    >
      {children}
    </span>
  );
}

export default ActionBlink;

