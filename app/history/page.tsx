export default function History() {

    // Sample data for history entries
    const history = [
    {
      id: 1,
      date: "2025-02-10",
      threat: "High",
      preview: "Urgent: Update your password now...",
    },
    {
      id: 2,
      date: "2025-02-09",
      threat: "Low",
      preview: "Newsletter: February updates...",
    },
    {
      id: 3,
      date: "2025-02-08",
      threat: "Medium",
      preview: "Your package delivery failed...",
    },
  ];

 return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-4xl flex-col items-center py-20 px-10 bg-white dark:bg-black sm:items-start">

        <h1 className="w-full text-2xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50 mb-8 text-center sm:text-left">
          Past Analyses
        </h1>

        {/* Table container */}
        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse border border-zinc-300 dark:border-zinc-700">
            <thead className="bg-zinc-200 dark:bg-zinc-800">
              <tr>
                <th className="border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-left">
                  Date
                </th>
                <th className="border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-left">
                  Threat Level
                </th>
                <th className="border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-left">
                  Preview
                </th>
                <th className="border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-left">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {history.map((entry) => (
                <tr key={entry.id} className="hover:bg-zinc-100 dark:hover:bg-zinc-900">
                  <td className="border border-zinc-300 dark:border-zinc-700 px-4 py-2">
                    {entry.date}
                  </td>

                  <td
                    className={`border border-zinc-300 dark:border-zinc-700 px-4 py-2 font-medium ${
                      entry.threat === "High"
                        ? "text-red-600"
                        : entry.threat === "Medium"
                        ? "text-orange-500"
                        : "text-green-600"
                    }`}
                  >
                    {entry.threat}
                  </td>

                  <td className="border border-zinc-300 dark:border-zinc-700 px-4 py-2">
                    {entry.preview}
                  </td>

                  <td className="border border-zinc-300 dark:border-zinc-700 px-4 py-2">
                    <button className="text-blue-600 hover:text-blue-800">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
}  