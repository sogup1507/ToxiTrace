export default function Card({ children, className = '', hover = false, as: As = 'div' }) {
  return (
    <As
      className={`bg-surface border border-hair rounded-2xl shadow-elevated
        ${hover ? 'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow' : ''}
        ${className}`}
    >
      {children}
    </As>
  );
}
