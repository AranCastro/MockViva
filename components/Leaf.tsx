import type { ReactNode } from "react";

const STRIPS = 6;

/**
 * A sheet of paper that bends as it turns. Each strip is hinged to the one before it,
 * so the sheet curves instead of swinging like a door. Decoration only.
 */
function Strip({ k, children }: { k: number; children?: ReactNode }) {
  return (
    <div className="strip">
      <div className="strip-front">
        <div className="strip-in" style={{ left: `${-k * 100}%` }}>
          {children}
        </div>
      </div>
      <div className="strip-back" />
      {k + 1 < STRIPS && <Strip k={k + 1}>{children}</Strip>}
    </div>
  );
}

export function Leaf({ children, onTurned }: { children?: ReactNode; onTurned?: () => void }) {
  return (
    <div className="leaf" aria-hidden="true" onAnimationEnd={(e) => e.animationName.startsWith("turn") && onTurned?.()}>
      <Strip k={0}>{children}</Strip>
    </div>
  );
}
