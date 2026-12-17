/** Radio chips. Uncontrolled by default, or controlled with value and onChange. */
export default function Choices({ legend, name, options, initial, value, onChange }: {
  legend: string;
  name: string;
  options: Record<string, string>;
  initial?: string;
  value?: string;
  onChange?: (value: string) => void;
}) {
  const first = Object.keys(options)[0];
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="opts">
        {Object.entries(options).map(([key, label]) => (
          <label key={key}>
            <input
              type="radio"
              name={name}
              value={key}
              {...(onChange ? { checked: value === key, onChange: () => onChange(key) } : { defaultChecked: key === (initial ?? first) })}
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
