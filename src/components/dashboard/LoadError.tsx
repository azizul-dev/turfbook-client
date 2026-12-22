import { RotateCw, TriangleAlert } from "lucide-react";

// Shown when data could not be loaded, with a button to try again
export default function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="alert alert-error alert-soft">
      <TriangleAlert size={20} />
      <span>{message}</span>
      <button onClick={onRetry} className="btn btn-sm">
        <RotateCw size={14} /> Try again
      </button>
    </div>
  );
}
