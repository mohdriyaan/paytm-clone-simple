export function InputBox({ label, placeholder, onChange, type = "text", value }) {
  return (
    <div className="mb-4 text-left">
      <label className="mb-1.5 block text-xs font-semibold tracking-wide text-ink-900/50 uppercase">
        {label}
      </label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full rounded-lg border border-ink-900/15 bg-white px-3.5 py-2.5 text-sm text-ink-900 outline-none transition placeholder:text-ink-900/30 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
      />
    </div>
  )
}
