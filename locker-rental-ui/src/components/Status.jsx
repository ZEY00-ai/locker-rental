export default function Status({ loading, error, onRetry }) {
  if (error) {
    return (
      <div className="alert" role="alert">
        <span>{error}</span>
        <button type="button" className="button ghost" onClick={onRetry}>Coba lagi</button>
      </div>
    );
  }
  return loading ? <p className="empty" role="status">Memuat data...</p> : null;
}