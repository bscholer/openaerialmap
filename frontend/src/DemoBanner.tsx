import { useEffect } from "react";

import { getOptionalRuntimeConfig } from "./runtimeConfig";

const TITLE_PREFIX = "[Unofficial demo] ";

// Shown only when VITE_DEMO_BANNER is set, so production is unaffected. The
// value is the message. It is not dismissible, so a screenshot or a shared
// link always shows that this is not the official site.
export default function DemoBanner() {
  const message = getOptionalRuntimeConfig("VITE_DEMO_BANNER");

  useEffect(() => {
    if (!message || document.title.startsWith(TITLE_PREFIX)) return;
    document.title = TITLE_PREFIX + document.title;
  }, [message]);

  if (!message) return null;
  return (
    <div role="note" className="oam-demo-banner">
      <strong>Unofficial demo.</strong> {message}
    </div>
  );
}
