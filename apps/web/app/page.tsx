type ProjectStatus = "HEALTHY" | "WARNING" | "CRITICAL" | "UNKNOWN";

type Project = {
  id: string;
  name: string;
  clientName: string;
  environment: string;
  status: ProjectStatus;
  uptime: string;
  responseTimeMs: number | null;
  lastCheck: string;
  ownerName: string;
};

const projects: Project[] = [
  {
    id: "1",
    name: "CRM System",
    clientName: "Client A",
    environment: "production",
    status: "HEALTHY",
    uptime: "99.98%",
    responseTimeMs: 184,
    lastCheck: "1 min ago",
    ownerName: "Pitch",
  },
  {
    id: "2",
    name: "Customer Portal",
    clientName: "Client B",
    environment: "production",
    status: "WARNING",
    uptime: "99.42%",
    responseTimeMs: 1480,
    lastCheck: "2 min ago",
    ownerName: "Team Web",
  },
  {
    id: "3",
    name: "Internal API",
    clientName: "Lanna",
    environment: "staging",
    status: "CRITICAL",
    uptime: "96.10%",
    responseTimeMs: null,
    lastCheck: "Failed",
    ownerName: "Team API",
  },
  {
    id: "4",
    name: "Legacy Report",
    clientName: "Client C",
    environment: "production",
    status: "UNKNOWN",
    uptime: "-",
    responseTimeMs: null,
    lastCheck: "Never",
    ownerName: "Unassigned",
  },
];

const statusStyles: Record<ProjectStatus, string> = {
  HEALTHY: "bg-green-100 text-green-700 ring-green-600/20",
  WARNING: "bg-yellow-100 text-yellow-800 ring-yellow-600/20",
  CRITICAL: "bg-red-100 text-red-700 ring-red-600/20",
  UNKNOWN: "bg-gray-100 text-gray-700 ring-gray-600/20",
};

const statusLabel: Record<ProjectStatus, string> = {
  HEALTHY: "Healthy",
  WARNING: "Warning",
  CRITICAL: "Critical",
  UNKNOWN: "Unknown",
};

function SummaryCard({
  title,
  value,
  description,
}: {
  title: string;
  value: string | number;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="mt-3 text-3xl font-semibold text-gray-950">{value}</p>
      <p className="mt-2 text-sm text-gray-500">{description}</p>
    </div>
  );
}

export default function Home() {
  const total = projects.length;
  const healthy = projects.filter((project) => project.status === "HEALTHY").length;
  const warning = projects.filter((project) => project.status === "WARNING").length;
  const critical = projects.filter((project) => project.status === "CRITICAL").length;

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Project Health Portal</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-950">
              Lanna Watch Dashboard
            </h1>
            <p className="mt-2 text-gray-600">
              Monitor project uptime, response time, incidents, and ownership in one place.
            </p>
          </div>

          <button className="rounded-xl bg-gray-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-gray-800">
            + Add Project
          </button>
        </header>

        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <SummaryCard
            title="Total Projects"
            value={total}
            description="All registered projects"
          />
          <SummaryCard
            title="Healthy"
            value={healthy}
            description="Running normally"
          />
          <SummaryCard
            title="Warning"
            value={warning}
            description="Needs attention soon"
          />
          <SummaryCard
            title="Critical"
            value={critical}
            description="Currently failing"
          />
        </section>

        <section className="mt-8 rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-5 py-4">
            <h2 className="text-lg font-semibold text-gray-950">Projects</h2>
            <p className="mt-1 text-sm text-gray-500">
              Latest health check status across all monitored systems.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Project</th>
                  <th className="px-5 py-3 font-semibold">Client</th>
                  <th className="px-5 py-3 font-semibold">Environment</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold">Uptime</th>
                  <th className="px-5 py-3 font-semibold">Response</th>
                  <th className="px-5 py-3 font-semibold">Last Check</th>
                  <th className="px-5 py-3 font-semibold">Owner</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {projects.map((project) => (
                  <tr key={project.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <div className="font-medium text-gray-950">{project.name}</div>
                    </td>
                    <td className="px-5 py-4 text-gray-600">{project.clientName}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-lg bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">
                        {project.environment}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyles[project.status]}`}
                      >
                        {statusLabel[project.status]}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-gray-600">{project.uptime}</td>
                    <td className="px-5 py-4 text-gray-600">
                      {project.responseTimeMs ? `${project.responseTimeMs} ms` : "-"}
                    </td>
                    <td className="px-5 py-4 text-gray-600">{project.lastCheck}</td>
                    <td className="px-5 py-4 text-gray-600">{project.ownerName}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}