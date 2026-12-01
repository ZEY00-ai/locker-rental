import { useState } from "react";

export default function AuthForm({ title, fields, submitLabel, onSubmit, footer }) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((f) => [f.name, ""]))
  );
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErrors({});
    setFailure("");
    setBusy(true);
    try {
      await onSubmit(values);
    } catch (error) {
      setErrors(error.errors ?? {});
      setFailure(error.message);
      setBusy(false);
    }
  }

  return (
    <section className="glass section auth">
      <h1>{title}</h1>
      <form onSubmit={submit}>
        {failure && <p className="alert" role="alert">{failure}</p>}
        {fields.map(({ name, label, ...input }) => (
          <label key={name} className="field">
            {label}
            <input
              {...input} name={name} required value={values[name]}
              aria-invalid={Boolean(errors[name])}
              onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
            />
            {errors[name] && <small role="alert">{errors[name][0]}</small>}
          </label>
        ))}
        <button type="submit" className="button" disabled={busy}>
          {busy ? "Memproses..." : submitLabel}
        </button>
      </form>
      <p>{footer}</p>
    </section>
  );
}