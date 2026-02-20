import type { Init } from "./Start";
import { createPureBFVM, execute, requestInput, type PureBFVM } from "./webpurebf";

export interface RunnerSnapshot {
  tape: Uint8Array;
  data_pointer: number;
  program: string;
  program_counter: number;
  output: number[];
  speed: number;
}

export class Runner {
  private vm: PureBFVM;
  private gen: ReturnType<typeof execute>;
  private input: number[];
  private output: number[] = [];
  private speed: number = -100;
  private interval: NodeJS.Timeout | null = null; // 型騙し☆
  private is_stopped = false;
  private snapshot: RunnerSnapshot;

  constructor(init: Init) {
    this.vm = createPureBFVM(init.program);
    this.gen = execute(this.vm);
    this.input = [...init.input];
    this.change_speed(init.speed);
    this.snapshot = this.generate_snapshot();
  }

  change_speed(speed: number) {
    this.speed = speed;
    if (this.interval) {
      clearInterval(this.interval);
    }
    if (speed !== -100) {
      this.interval = setInterval(this.step.bind(this), speed >= 0 ? 16 : speed**2);
    }
    this.notify();
  }

  private step() {
    if (this.is_stopped) {
      this.notify();
      return;
    }
    if (this.speed >= 0) {
      for (let i = 0; i < this.speed**2; i++) {
        this.internal_step();
      }
    } else if (this.speed !== -100) {
      this.internal_step();
    }
    this.notify();
  }
  private internal_step() {
    const iter_res = this.gen.next();
    if (!iter_res.done) {
      if (iter_res.value === requestInput) {
        this.gen.next(this.input.shift());
      } else if (typeof iter_res.value === "number") {
        this.output.push(iter_res.value);
        this.gen.next();
      }
    } else {
      this.is_stopped = true;
      if (this.interval) {
        clearInterval(this.interval);
        this.interval = null;
      }
    }
  }
  step_once() {
    this.internal_step();
    this.notify();
  }

  private generate_snapshot(): RunnerSnapshot {
    return {
      tape: this.vm.tape,
      data_pointer: this.vm.data_pointer,
      program: this.vm.program,
      program_counter: this.vm.program_counter,
      output: this.output,
      speed: this.speed,
    };
  }

  private listeners = new Set<() => void>();
  subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  notify() {
    this.snapshot = this.generate_snapshot();
    for (const fn of this.listeners) {
      fn();
    }
  }
  get_snapshot(): RunnerSnapshot {
    return this.snapshot;
  }
}
