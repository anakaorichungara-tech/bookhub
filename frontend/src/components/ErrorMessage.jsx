export default function ErrorMessage({ mensaje }) {
  if (!mensaje) return null;
  return <p className="mensaje error" role="alert">⚠️ {mensaje}</p>;
}
