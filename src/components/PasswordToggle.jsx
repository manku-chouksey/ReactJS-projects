import { useState } from "react";

function PasswordToggle() {

  const [show, setShow] = useState(false);

  return (
    <div>
      <h2>Password Toggle</h2>

      <input
        type={show ? "text" : "password"}
        placeholder="Enter password"
      />

      <button onClick={() => setShow(!show)}>
        Show / Hide
      </button>
    </div>
  );
}

export default PasswordToggle;