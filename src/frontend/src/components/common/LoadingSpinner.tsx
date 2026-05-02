export default function LoadingSpinner() {
  return (
    <div
      className="flex items-center justify-center min-h-[200px]"
      data-ocid="loading_state"
    >
      <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
    </div>
  );
}
