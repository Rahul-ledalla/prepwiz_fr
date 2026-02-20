import { useState } from "react";
import usePrompts from "./hooks/usePrompts";
import Spinner from "../../../components/common/Spinner";
import PromptsTable from "./components/PromptsTable";
import CreatePromptModal from "./components/CreatePromptModal";

export default function PromptsPage() {
  const { prompts, loading, createNew, updateExisting, remove, activate } =
    usePrompts();

  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Prompt Management</h2>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Create Prompt Version
        </button>
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <PromptsTable
          prompts={prompts}
          onActivate={activate}
          onDelete={remove}
          onUpdate={updateExisting}
        />
      )}

      <CreatePromptModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onCreate={createNew}
      />
    </div>
  );
}
