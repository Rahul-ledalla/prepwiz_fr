import { useState, useEffect } from "react";
import Modal from "../../../../../components/common/Modal";
import { createSection, updateSection } from "../../../../../api/sections.api";

export default function CreateSectionModal({
  open,
  onClose,
  paperId,
  section,
  refresh,
}) {
  const [form, setForm] = useState({
    name: "",
    code: "",
  });

  useEffect(() => {
    if (section) {
      setForm({
        name: section.name,
        code: section.code,
      });
    } else {
      setForm({ name: "", code: "" });
    }
  }, [section]);

  const handleSubmit = async () => {
    if (section) {
      await updateSection(section._id, form);
    } else {
      await createSection({
        paper: paperId,
        ...form,
      });
    }

    refresh();
    onClose();
  };

  return (
    <Modal isOpen={open} onClose={onClose} title="Section">
      <div className="space-y-3">
        <input
          placeholder="Section Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 w-full rounded"
        />

        <input
          placeholder="Code"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
          className="border p-2 w-full rounded"
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        >
          {section ? "Update" : "Create"}
        </button>
      </div>
    </Modal>
  );
}
