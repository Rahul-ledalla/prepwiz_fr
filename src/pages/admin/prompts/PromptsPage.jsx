import { useState } from "react";
import usePrompts from "./hooks/usePrompts";
import Spinner from "../../../components/common/Spinner";
import PromptsTable from "./components/PromptsTable";
import CreatePromptModal from "./components/CreatePromptModal";
import AdminSectionHeader from "../../../components/common/admin/AdminSectionHeader";

export default function PromptsPage() {
  const { prompts, loading, createNew, updateExisting, remove, activate } =
    usePrompts();

  const [showModal, setShowModal] = useState(false);

  return (
    <div className="space-y-5">
      <AdminSectionHeader
        title="Prompt Management"
        subtitle="Manage prompt versions and activation status."
        actionLabel="+ Create Prompt Version"
        onAction={() => setShowModal(true)}
      />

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
