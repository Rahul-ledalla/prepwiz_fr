import PromptRow from "./PromptRow";

export default function PromptsTable({
  prompts,
  onActivate,
  onDelete,
  onUpdate,
}) {
  const grouped = prompts.reduce((acc, prompt) => {
    if (!acc[prompt.code]) acc[prompt.code] = [];
    acc[prompt.code].push(prompt);
    return acc;
  }, {});

  return (
    <div className="space-y-8">
      {Object.keys(grouped).map((code) => (
        <div
          key={code}
          className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6"
        >
          <h3 className="text-lg font-bold mb-4 border-b border-gray-200 pb-2">
            {code}
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[760px]">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-2 text-left font-semibold">Version</th>
                  <th className="p-2 text-left font-semibold">Exam</th>
                  <th className="p-2 text-center font-semibold">Status</th>
                  <th className="p-2 text-center font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {grouped[code].map((prompt) => (
                  <PromptRow
                    key={prompt._id}
                    prompt={prompt}
                    onActivate={onActivate}
                    onDelete={onDelete}
                    onUpdate={onUpdate}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
