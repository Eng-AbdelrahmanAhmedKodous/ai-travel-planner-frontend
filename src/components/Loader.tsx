export default function Loader({ text = 'Loading…' }: { text?: string }) {
  return (
    <div className="loader">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  );
}
