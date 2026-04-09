import { useState } from "react";

function Toggle() {

  const [show, setShow] = useState(false);

  return (
    <div>
      <h2>Toggle Text</h2>

      <button onClick={() => setShow(!show)}>
        Toggle
      </button>

      {show && <p>Hello I am visible!</p>}
    </div>
  );
}

export default Toggle;