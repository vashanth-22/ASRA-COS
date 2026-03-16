export default function Stars({ rating, size = 12 }) {
  return (
    <span style={{ display: 'inline-flex', gap: 1 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <span
          key={i}
          style={{
            fontSize: size,
            color: i <= Math.round(rating) ? 'var(--gold2)' : 'rgba(250,246,240,.2)',
          }}
        >
          ★
        </span>
      ))}
    </span>
  );
}
