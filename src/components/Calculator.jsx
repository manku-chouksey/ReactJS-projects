import { useState } from "react";

function Calculator() {

  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(0);

  return (
    <div>
      <h2>Calculator</h2>

      <input onChange={(e)=>setNum1(e.target.value)} />
      <input onChange={(e)=>setNum2(e.target.value)} />

      <button onClick={()=>setResult(Number(num1)+Number(num2))}>
        Add
      </button>

      <button onClick={()=>setResult(Number(num1)-Number(num2))}>
        Subtract
      </button>

      <h3>Result: {result}</h3>
    </div>
  );
}

export default Calculator;