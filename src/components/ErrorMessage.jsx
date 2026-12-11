export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state error" role="alert">
      <h3>Could not load data</h3>
      <p>{message}</p>
      {onRetry && (
        <button className="btn" onClick={onRetry}>Try again</button>
      )}
    </div>
  );
}
