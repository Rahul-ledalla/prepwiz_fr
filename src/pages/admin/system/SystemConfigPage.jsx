import { useState, useEffect } from "react";
import useSystemConfig from "./hooks/useSystemConfig";
import Spinner from "../../../components/common/Spinner";
import AdminSectionHeader from "../../../components/common/admin/AdminSectionHeader";

export default function SystemConfigPage() {
  const { config, loading, saveConfig } = useSystemConfig();
  const [form, setForm] = useState(null);

  useEffect(() => {
    if (config) setForm(config);
  }, [config]);

  if (loading || !form) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <Spinner />
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    await saveConfig(form);
    alert("System config updated successfully");
  };

  return (
    <div className="space-y-5">
      <AdminSectionHeader
        title="System Configuration"
        subtitle="Manage global limits, credit costs, and AI execution controls."
      />

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">
              Evaluation Credit Cost
            </span>
            <input
              type="number"
              value={form.evaluationCreditCost}
              onChange={(e) =>
                setForm({ ...form, evaluationCreditCost: e.target.value })
              }
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">
              Question Generation Credit Cost
            </span>
            <input
              type="number"
              value={form.questionGenerationCreditCost}
              onChange={(e) =>
                setForm({
                  ...form,
                  questionGenerationCreditCost: e.target.value,
                })
              }
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">
              Daily Answer Limit
            </span>
            <input
              type="number"
              value={form.dailyAnswerLimit}
              onChange={(e) =>
                setForm({ ...form, dailyAnswerLimit: e.target.value })
              }
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">
              AI Rate Limit / Minute
            </span>
            <input
              type="number"
              value={form.aiGlobalRateLimitPerMinute}
              onChange={(e) =>
                setForm({
                  ...form,
                  aiGlobalRateLimitPerMinute: e.target.value,
                })
              }
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">
              AI Concurrency
            </span>
            <input
              type="number"
              value={form.aiConcurrency}
              onChange={(e) =>
                setForm({ ...form, aiConcurrency: e.target.value })
              }
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">
              AI Max Retries
            </span>
            <input
              type="number"
              value={form.aiMaxRetries}
              onChange={(e) =>
                setForm({ ...form, aiMaxRetries: e.target.value })
              }
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <label className="flex flex-col gap-1 md:col-span-2">
            <span className="text-sm font-medium text-gray-700">
              Hard Credit Safety Cap
            </span>
            <input
              type="number"
              value={form.hardCreditSafetyCap}
              onChange={(e) =>
                setForm({ ...form, hardCreditSafetyCap: e.target.value })
              }
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isLocked}
              onChange={(e) =>
                setForm({ ...form, isLocked: e.target.checked })
              }
              className="h-4 w-4"
            />
            <span className="text-sm font-medium text-gray-700">
              Lock Configuration
            </span>
          </label>
        </div>

        <div>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
