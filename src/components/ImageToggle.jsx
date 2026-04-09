import { useState } from "react";

function ImageToggle() {

  const [toggle, setToggle] = useState(true);

  return (
    <div>
      <h2>Image Toggle</h2>

      <img
        src={toggle
          ? "https://picsum.photos/200"
          : "https://picsum.photos/201"}
        alt="toggle"
      />

      <button onClick={() => setToggle(!toggle)}>
        Change Image
      </button>
    </div>
  );
}

export default ImageToggle;