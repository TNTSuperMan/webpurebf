export interface PureBFVM {
  tape: Uint8Array;
  data_pointer: number;

  program: string;
  program_counter: number;
  jump_table: Map<number, number>;
}

export const requestInput = Symbol("requestInput");

export function createPureBFVM(program: string): PureBFVM {
  const jump_table = new Map<number, number>();
  const stack: number[] = [];
  for (const [i, c] of [...program].entries()) {
    switch (c) {
      case "[": stack.push(i); break;
      case "]":
        const start = stack.pop();
        if (start === undefined) {
          throw new Error("unmatch bracket found");
        }
        jump_table.set(start, i);
        jump_table.set(i, start);
        break;
    }
  }
  return {
    tape: new Uint8Array(65536),
    data_pointer: 0,

    program,
    program_counter: 0,
    jump_table,
  };
}

export function* execute(vm: PureBFVM): Generator<undefined | number | typeof requestInput, undefined, undefined | number> {
  while (vm.program_counter < vm.program.length) {
    switch (vm.program[vm.program_counter]) {
      case "+": vm.tape[vm.data_pointer]!++; break;
      case "-": vm.tape[vm.data_pointer]!--; break;
      case "<": vm.data_pointer--; break;
      case ">": vm.data_pointer++; break;
      case ".": yield vm.tape[vm.data_pointer]!; break;
      case ",":
        vm.tape[vm.data_pointer] = (yield requestInput) ?? 0;
        break;
      case "[":
        if (vm.tape[vm.data_pointer] === 0) {
          vm.program_counter = vm.jump_table.get(vm.program_counter)!;
        }
        break;
      case "]":
        if (vm.tape[vm.data_pointer] !== 0) {
          vm.program_counter = vm.jump_table.get(vm.program_counter)!;
        }
        break;
    }
    vm.program_counter++;
    yield;
  }
}
