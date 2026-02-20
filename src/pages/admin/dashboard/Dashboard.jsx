import useDashboard from "./hooks/useDashboard";
import Spinner from "../../../components/common/Spinner";

export default function AdminDashboard() {
  const { stats, loading } = useDashboard();

  if (loading || !stats) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
        <p className="text-xs uppercase tracking-[0.18em] text-gray-500 mb-2">
          Admin Overview
        </p>
        <h1 className="text-3xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Quick operational view across users, content, answers, and credits.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard
          label="Total Users"
          value={stats.users.total}
          tone="slate"
          subtitle={`${formatNumber(stats.users.active)} active`}
        />
        <KpiCard
          label="Questions"
          value={stats.content.questions}
          tone="blue"
          subtitle={`${formatNumber(stats.content.exams)} exams configured`}
        />
        <KpiCard
          label="Pending Evaluations"
          value={stats.answers.pending}
          tone="amber"
          subtitle={`${formatNumber(stats.answers.total)} total answers`}
        />
        <KpiCard
          label="Credits Used"
          value={stats.creditsUsed}
          tone="emerald"
          subtitle="Cumulative usage"
        />
      </div>

      <section className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
        <SectionHeader title="Users" subtitle="Account availability snapshot" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <MetricCard label="Total Users" value={stats.users.total} />
          <MetricCard label="Active Users" value={stats.users.active} />
          <MetricCard label="Disabled Users" value={stats.users.disabled} />
        </div>
      </section>

      <section className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
        <SectionHeader title="Content" subtitle="Structured assessment content" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard label="Exams" value={stats.content.exams} />
          <MetricCard label="Papers" value={stats.content.papers} />
          <MetricCard label="Sections" value={stats.content.sections} />
          <MetricCard label="Questions" value={stats.content.questions} />
        </div>
      </section>

      <section className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
        <SectionHeader
          title="Answer Evaluation"
          subtitle="Evaluation processing status"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <MetricCard label="Total Answers" value={stats.answers.total} />
          <MetricCard label="Pending" value={stats.answers.pending} />
          <MetricCard label="Completed" value={stats.answers.completed} />
        </div>
      </section>

      <section className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
        <SectionHeader title="Credits" subtitle="Global credit consumption" />
        <div className="grid grid-cols-1 gap-4">
          <MetricCard label="Total Credits Used" value={stats.creditsUsed} />
        </div>
      </section>
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-4">
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
    </div>
  );
}

function MetricCard({ label, value }) {
  return (
    <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/60">
      <p className="text-xs uppercase tracking-wide text-gray-500">{label}</p>
      <h3 className="text-3xl font-semibold text-gray-900 mt-2">
        {formatNumber(value)}
      </h3>
    </div>
  );
}

function KpiCard({ label, value, subtitle, tone = "slate" }) {
  const toneClass = {
    slate: "border-slate-200 bg-slate-50/70",
    blue: "border-blue-200 bg-blue-50/70",
    amber: "border-amber-200 bg-amber-50/70",
    emerald: "border-emerald-200 bg-emerald-50/70",
  }[tone];

  return (
    <div className={`border rounded-xl p-4 ${toneClass}`}>
      <p className="text-xs uppercase tracking-wide text-gray-600">{label}</p>
      <h3 className="text-3xl font-semibold text-gray-900 mt-2">
        {formatNumber(value)}
      </h3>
      <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
    </div>
  );
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(Number(value) || 0);
}
