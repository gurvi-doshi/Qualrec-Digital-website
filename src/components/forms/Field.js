// Reusable form controls with labels and error messages.
const inputClasses = (error) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-charcoal placeholder:text-midgrey transition-colors focus:outline-none focus:ring-2 focus:ring-electric/30 ${
    error ? "border-red-500 focus:border-red-500" : "border-midgrey/40 focus:border-electric"
  }`;

export function Field({ label, name, error, required, as = "input", options, className = "", ...props }) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    className: inputClasses(error),
    ...props,
  };

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-navy">
        {label}
        {required ? <span className="text-action"> *</span> : <span className="font-normal text-midgrey"> (optional)</span>}
      </label>

      {as === "textarea" && <textarea rows={5} {...shared} />}
      {as === "select" && (
        <select defaultValue="" {...shared}>
          <option value="" disabled>
            {props.placeholder || "Please choose"}
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      )}
      {as === "input" && <input {...shared} />}

      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function ConsentCheckbox({ name = "consent", error, children }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-sm text-charcoal/80">
        <input
          type="checkbox"
          name={name}
          required
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-midgrey text-action focus:ring-electric"
        />
        <span>{children}</span>
      </label>
      {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
    </div>
  );
}

// Hidden field that only bots fill in.
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
