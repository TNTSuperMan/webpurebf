export function SpeedChanger({ value, onChange }: { value: number, onChange: (value: number) => void }) {
  return (
    <div className="speedchanger">
      {
        value >= 0
          ? `${value**2}op/1frame`
          : value === -100
            ? "Stop"
            : `${value**2}ms/1op`
      }<br />
      <input type="range" name="speed" min={-100} max={100} value={value} onChange={e=>onChange(e.target.valueAsNumber||1/*0は1に矯正*/)} />
    </div>
  );
}
