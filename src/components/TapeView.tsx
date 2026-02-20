import { useState } from "react";

function* range(count: number) {
  for (let i = 0; i < count; i++) {
    yield i;
  }
}

export function TapeView({ tape, dataPointer }: { tape: Uint8Array, dataPointer: number }) {
  const [offset, setOffset] = useState(0);

  return (
    <div className="tape">
      <div className="panel">
        dp: {dataPointer} <br />
        offset: <input type="number" value={offset} onChange={e=>setOffset(Math.min(4064, e.target.valueAsNumber||0))} min={0} max={4064} />
      </div>
      <div className="tapetable">
        <table>
          <thead>
            <tr>
              <th>addr</th>
              <th>0</th>
              <th>1</th>
              <th>2</th>
              <th>3</th>
              <th>4</th>
              <th>5</th>
              <th>6</th>
              <th>7</th>
              <th>8</th>
              <th>9</th>
              <th>A</th>
              <th>B</th>
              <th>C</th>
              <th>D</th>
              <th>E</th>
              <th>F</th>
            </tr>
          </thead>
          <tbody>
            {
              range(32).map(i=><tr key={i+offset}>
                <th>{(i+offset).toString(16).padStart(3,"0").toUpperCase()+"0"}</th>
                {
                  range(16).map(k=><td key={k} className={(i+offset)*16+k === dataPointer ? "pointer" : ""}>{
                    tape[(i+offset)*16+k]!.toString(16).padStart(2,"0")
                  }</td>).toArray()
                }
              </tr>).toArray()
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}
