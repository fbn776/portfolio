"use client";

import { useState } from "react";
import { Icon } from "./solar-icon";

// Illustrative examples only. No production inventory or model calls.
const samples = [
  { text: "Ocean view deluxe, one king bed for two. Breakfast included.", beds: "1 king", guests: 2, view: "ocean", breakfast: true },
  { text: "Twin room overlooking the garden. Sleeps two, room only.", beds: "2 singles", guests: 2, view: "garden", breakfast: false },
  { text: "City view family suite with 2 queens. Sleeps 4, includes breakfast.", beds: "2 queens", guests: 4, view: "city", breakfast: true },
];

export function Inventory() {
  const [index, setIndex] = useState(0);
  const room = samples[index];
  return (
    <div className="inventory">
      <div className="sample-bar">
        <span>Sample room {index + 1} / {samples.length}</span>
        <button type="button" onClick={() => setIndex((index + 1) % samples.length)}>
          Next sample <Icon name="refresh" />
        </button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p className="room-text">{room.text}</p>
        <pre className="room-json" key={index}><code>
          {"{\n  beds: "}<span>&quot;{room.beds}&quot;</span>
          {",\n  guests: "}<b>{room.guests}</b>
          {",\n  view: "}<span>&quot;{room.view}&quot;</span>
          {",\n  breakfast: "}<b>{String(room.breakfast)}</b>{"\n}"}
        </code></pre>
      </div>
      <noscript><style>{".sample-bar button {display:none}"}</style></noscript>
    </div>
  );
}
