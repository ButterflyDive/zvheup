// free signals: https://194-242-56-10.sslip.io/m/gh
export default function FieldError({ id, error }: { id?: string; error?: string }) {
  if (!error) return null
  return <p id={id} role="alert" className="mt-1.5 text-xs text-loss-700">{error}</p>
}
