import { useState } from "react";
import { SpeedChanger } from "./SpeedChanger";

export interface Init {
  program: string;
  input: Uint8Array;
  speed: number;
}

export function Start({ onSubmit }: { onSubmit(init: Init): void }) {
  const [program, setProgram] = useState("");
  const [input_hex, setInputHex] = useState("");
  const [speed, setSpeed] = useState(1);

  return (
    <div className="start">
      <h2>Program</h2>
      <textarea name="program" placeholder="enter bf code here" value={program} onChange={e=>setProgram(e.target.value)}></textarea>

      <h2>Input</h2>
      <textarea name="input" placeholder="enter program input as hex here" value={input_hex} onChange={e=>setInputHex(e.target.value)}></textarea>
      <button onClick={()=>setInputHex([...new TextEncoder().encode(input_hex)].map(e=>e.toString(16).padStart(2,"0")).join(""))}>ToHex</button>

      <h2>Speed</h2>
      <SpeedChanger value={speed} onChange={setSpeed} />

      <button
        onClick={() => {
          onSubmit({
            program,
            input: new Uint8Array([...input_hex.replaceAll(/[^0-9A-Fa-f]/g,"")].map((e,i,a)=>i%2===0?parseInt(e.concat(a[i+1]??"0"),16):null).filter(e=>e!==null)),
            speed,
          });
        }}
      >Start</button>

      <h2>Credit</h2>
      react, react-dom: <a target="_blank" href="https://github.com/facebook/react/blob/main/LICENSE">MIT License</a> <br />
      Bun: <a target="_blank" href="https://bun.com/docs/project/license">MIT License</a>

      webpurebf sourcecode at <a target="_blank" href="https://github.com/TNTSuperMan/webpurebf">GitHub</a>
    </div>
  );
}
