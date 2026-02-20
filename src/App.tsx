import { useState } from "react";
import "./index.css";
import { Start, type Init } from "./Start";
import { Runtime } from "./Runtime";

export function App() {
  const [state, setState] = useState<null | Init>(null);
  if (state === null) {
    return (
      <Start onSubmit={setState} />
    );
  } else {
    return (
      <Runtime init={state} />
    );
  }
}
