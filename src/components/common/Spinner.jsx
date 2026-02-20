export default function Spinner({ size = "md", fullScreen = false }) {
  const sizes = {
    sm: "w-4 h-4 border-2",
    md: "w-8 h-8 border-4",
    lg: "w-12 h-12 border-4",
  };

  const spinner = (
    <div
      className={`${sizes[size]} border-blue-500 border-t-transparent rounded-full animate-spin`}
    ></div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black/30 z-50">
        {spinner}
      </div>
    );
  }

  return <div className="flex justify-center items-center py-4">{spinner}</div>;
}
