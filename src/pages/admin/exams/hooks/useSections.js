import { useState } from "react";
import {
  getSections,
  createSection,
  updateSection,
  deleteSection,
} from "../../../../api/sections.api";

export default function useSections(paperId) {
  const [sections, setSections] = useState([]);

  const fetchSections = async () => {
    const res = await getSections(paperId);
    setSections(res.data.sections);
  };

  const addSection = async (data) => {
    await createSection({ ...data, paper: paperId });
    fetchSections();
  };

  const editSection = async (id, data) => {
    await updateSection(id, data);
    fetchSections();
  };

  const removeSection = async (id) => {
    await deleteSection(id);
    fetchSections();
  };

  return {
    sections,
    fetchSections,
    addSection,
    editSection,
    removeSection,
  };
}
