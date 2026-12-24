import React from "react";

/**
 * Vintage deep-crimson scalloped awning divider (transparent underside so real
 * paper texture of the next section flows seamlessly beneath the arches).
 */
export function RetroTicketEdge() {
  return (
    <div aria-hidden="true" className="relative z-20 w-full -mb-[14px] pointer-events-none select-none">
      <div className="h-[6px] w-full bg-[#6E0F12]" />
      <div className="retro-scallop-edge" />
    </div>
  );
}
