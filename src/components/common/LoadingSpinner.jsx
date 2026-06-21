export default function LoadingSpinner({ fullScreen = false }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`flex items-center justify-center ${fullScreen ? 'min-h-screen' : 'py-24'}`}
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-100 border-t-primary-600" />
    </div>
  )
}
