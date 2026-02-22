export default function ConfirmStartMockModal({
  open,
  onClose,
  onStart,
  onLater,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 space-y-6">
        <h3 className="text-lg font-semibold">Mock Created Successfully 🎉</h3>

        <p className="text-gray-600">Do you want to start attempting now?</p>

        <div className="flex justify-end gap-3">
          <button onClick={onLater} className="px-4 py-2 border rounded">
            Attempt Later
          </button>

          <button
            onClick={onStart}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Start Now
          </button>
        </div>
      </div>
    </div>
  );
}
