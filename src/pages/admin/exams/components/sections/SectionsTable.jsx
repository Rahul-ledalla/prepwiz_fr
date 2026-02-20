import { useEffect, useState } from "react";
import ConfirmDialog from "../../../../../components/common/ConfirmDialog";
import CreateSectionModal from "./CreateSectionModal";
import useSections from "../../hooks/useSections";

export default function SectionsTable({ paperId }) {
  const { sections, loading, fetchSections, removeSection } =
    useSections(paperId);

  const [showModal, setShowModal] = useState(false);
  const [editSectionData, setEditSectionData] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    sectionId: null,
  });

  useEffect(() => {
    fetchSections();
  }, []);

  return (
    <div className="bg-gray-50 p-4 rounded-lg mt-4 border">
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <h4 className="font-semibold">Sections</h4>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm"
        >
          + Add Section
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[680px]">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Code</th>
              <th className="p-2 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {sections.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center p-4 text-gray-400">
                  No sections added
                </td>
              </tr>
            )}

            {sections.map((section) => (
              <tr key={section._id} className="border-t hover:bg-gray-100">
                <td className="p-2">{section.name}</td>
                <td className="p-2">{section.code}</td>

                <td className="p-2 text-center space-x-3">
                  <button
                    onClick={() => setEditSectionData(section)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    ✏
                  </button>

                  <button
                    onClick={() =>
                      setConfirmDialog({
                        open: true,
                        sectionId: section._id,
                      })
                    }
                    className="text-red-600 hover:text-red-800"
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create Section Modal */}
      <CreateSectionModal
        open={showModal}
        paperId={paperId}
        onClose={() => setShowModal(false)}
        refresh={fetchSections}
      />

      {/* Edit Section Modal */}
      <CreateSectionModal
        open={!!editSectionData}
        paperId={paperId}
        section={editSectionData}
        onClose={() => setEditSectionData(null)}
        refresh={() => {
          fetchSections();
          setEditSectionData(null);
        }}
      />

      {/* Confirm Delete */}
      <ConfirmDialog
        isOpen={confirmDialog.open}
        title="Delete Section"
        message="Are you sure you want to delete this section?"
        onClose={() => setConfirmDialog({ open: false })}
        onConfirm={() => {
          removeSection(confirmDialog.sectionId);
          setConfirmDialog({ open: false });
        }}
      />
    </div>
  );
}
