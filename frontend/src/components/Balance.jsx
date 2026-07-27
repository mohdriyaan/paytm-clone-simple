export const Balance = ({ value }) => {
  return (
    <div className="mb-6 rounded-2xl bg-ink-900 px-6 py-5 text-white shadow-lg shadow-ink-900/10">
      <p className="text-xs tracking-widest text-white/50 uppercase">Your balance</p>
      {value === null ? (
        <div className="mt-3 h-8 w-32 animate-pulse rounded bg-white/10" />
      ) : (
        <p className="mt-1 font-mono text-3xl font-semibold tabular-nums">
          ₹{Number(value).toLocaleString("en-IN", { maximumFractionDigits: 2 })}
        </p>
      )}
    </div>
  )
}
