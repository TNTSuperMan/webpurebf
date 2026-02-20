import { useMemo, useSyncExternalStore } from "react";
import type { Init } from "./Start";
import { Runner } from "./runner";
import { SpeedChanger } from "./SpeedChanger";
import { TapeView } from "./components/TapeView";
import { ProgramView } from "./components/ProgramView";

export function Runtime({ init }: { init: Init }) {
  const runner = useMemo(() => new Runner(init), [init]);

  const state = useSyncExternalStore(
    runner.subscribe.bind(runner),
    runner.get_snapshot.bind(runner),
  );

  return (
    <div className="runtime">
      <div className="main-panel">
        <SpeedChanger value={state.speed} onChange={runner.change_speed.bind(runner)} />
        <button onClick={() => runner.change_speed(-100)}>Stop</button>
        <button onClick={() => runner.step_once()}>Step</button>
        <div className="out">
          <h3>output string</h3>
          <output>{String.fromCharCode(...state.output)}</output>
          <h3>output binary</h3>
          <output>{state.output.map(e=>e.toString(16).padStart(2,"0")).join(" ")}</output>
        </div>
      </div>
      <TapeView tape={state.tape} dataPointer={state.data_pointer} />
      <ProgramView program={state.program} programCounter={state.program_counter} />
    </div>
  );
}
