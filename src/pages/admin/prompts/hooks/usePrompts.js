import { useEffect, useState } from "react";
import {
  getPrompts,
  createPrompt,
  updatePrompt,
  deletePrompt,
  activatePrompt,
} from "../../../../api/prompts.api";

export default function usePrompts() {
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchPrompts = async () => {
    setLoading(true);
    try {
      const res = await getPrompts();
      setPrompts(res.data.prompts);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrompts();
  }, []);

  const createNew = async (data) => {
    await createPrompt(data);
    fetchPrompts();
  };

  const updateExisting = async (id, data) => {
    await updatePrompt(id, data);
    fetchPrompts();
  };

  const remove = async (id) => {
    await deletePrompt(id);
    fetchPrompts();
  };

  const activate = async (id) => {
    await activatePrompt(id);
    fetchPrompts();
  };

  return {
    prompts,
    loading,
    createNew,
    updateExisting,
    remove,
    activate,
  };
}
