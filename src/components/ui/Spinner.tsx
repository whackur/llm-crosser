export function Spinner({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <div
      role="status"
      className={`${className} border-2 border-primary/25 border-t-primary rounded-full animate-spin`}
    />
  );
}
