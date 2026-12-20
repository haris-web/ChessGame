import { ImageResponse } from "next/og";

import { ICON_KING, ICON_TILE, kingShapes } from "@/components/ui/Logo";

export const dynamic = "force-static";

/** Home-screen icon for iOS, written to out/apple-touch-icon.png at build time: the app's launcher icon. */
export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: ICON_TILE,
      }}
    >
      <svg viewBox="0 0 100 100" width="132" height="132">
        {kingShapes(ICON_KING)}
      </svg>
    </div>,
    { width: 180, height: 180 },
  );
}
