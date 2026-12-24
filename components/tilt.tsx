"use client";

/** Turns what is inside it toward the pointer. */
export function Tilt({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="tilt"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width - 0.5;
        const y = (e.clientY - box.top) / box.height - 0.5;
        e.currentTarget.style.setProperty("--ry", `${(-14 + x * 34).toFixed(1)}deg`);
        e.currentTarget.style.setProperty("--rx", `${(-y * 16).toFixed(1)}deg`);
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--ry");
        e.currentTarget.style.removeProperty("--rx");
      }}
    >
      {children}
    </div>
  );
}
