import { useState } from "react";

function ClickTracker() {

  const [clicks, setClicks] = useState(0);

  return (
    <div>
      <h2>Click Tracker</h2>

      <button onClick={() => setClicks(clicks + 1)}>
        Click Me
      </button>

      <p>Total Clicks: {clicks}</p>
    </div>
  );
}

export default ClickTracker;