export default function ToTop({ visible }) {
  return (
    <button
      id="to-top"
      type="button"
      aria-label="Back to top"
      className={visible ? 'show' : ''}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      ↑
    </button>
  );
}
