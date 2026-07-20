export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-primary animate-spin" />
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  )
}
