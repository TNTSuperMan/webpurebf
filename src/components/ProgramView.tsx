export function ProgramView({ program, programCounter }: { program: string, programCounter: number }) {
  return (
    <div className="program">
      <div className="panel">
        pc: {programCounter}
      </div>
      <code>
        {program.slice(0, programCounter)}
        <span className="executing">{program[programCounter]??""}</span>
        {program.slice(programCounter + 1)}
      </code>
    </div>
  );
}
