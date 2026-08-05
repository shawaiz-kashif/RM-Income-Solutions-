const SPEEDS = ["100 Mbps", "500 Mbps", "1 Gbps", "2 Gbps"];

const ROWS = [
  {
    file: "Small Document",
    size: "50KB",
    times: ["< 1 second", "< 1 second", "< 1 second", "< 1 second"],
  },
  {
    file: "eBook",
    size: "2.5MB",
    times: ["< 1 second", "< 1 second", "< 1 second", "< 1 second"],
  },
  {
    file: "Compressed file of high-res images",
    size: "425MB",
    times: ["34 seconds", "6.8 seconds", "3.4 seconds", "1.7 seconds"],
  },
  {
    file: "High-definition video",
    size: "2GB",
    times: ["2.6 minutes", "32 seconds", "16 seconds", "8 seconds"],
  },
  {
    file: "Large video game",
    size: "30GB",
    times: ["40 minutes", "8 minutes", "4 minutes", "2 minutes"],
  },
  {
    file: "Terabyte cloud storage",
    size: "1TB",
    times: ["22 hours", "4.4 hours", "2.2 hours", "1.1 hours"],
  },
];

export default function SpeedTable() {
  return (
    <section className="bg-surface py-24">
      <div className="auto-container">
        <h2 className="text-center text-3xl font-bold text-ink sm:text-4xl text-balance">
          Download times, by speed
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-ink-soft">
          A rough idea of what each Voltix speed tier actually gets you,
          file by file.
        </p>

        <div className="mt-12 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="bg-main-dim text-white">
                  <th className="px-6 py-4 text-left font-bold">File</th>
                  {SPEEDS.map((speed) => (
                    <th key={speed} className="px-6 py-4 text-left font-bold tabular-nums whitespace-nowrap">
                      {speed}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, i) => (
                  <tr
                    key={row.file}
                    className={`border-t border-ink/10 ${i % 2 === 1 ? "bg-surface/50" : ""}`}
                  >
                    <td className="px-6 py-4">
                      <span className="font-semibold text-ink">{row.file}</span>
                      <span className="ml-1.5 text-ink-soft">({row.size})</span>
                    </td>
                    {row.times.map((time, j) => (
                      <td key={j} className="px-6 py-4 tabular-nums text-ink-soft whitespace-nowrap">
                        {time}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
