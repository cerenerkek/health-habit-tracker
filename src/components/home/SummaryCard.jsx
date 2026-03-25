export default function SummaryCard({ title, value }) {
  return (
    <div className="summary-card">
      <p className="summary-title">{title}</p>
      <h3 className="summary-value">{value}</h3>
    </div>
  );
}
