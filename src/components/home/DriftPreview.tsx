/**
 * Stand-in artwork for the Drift Solutions project card, drawn from the live site's own
 * navy and gold identity and its published brand statement. Swap for a real screenshot
 * by setting `image` on the project in src/content/site.ts.
 */
export function DriftPreview() {
  return (
    <div
      className="flex h-full w-full flex-col bg-[#0B1B33]"
      role="img"
      aria-label="Preview of the DRIFT People & Management Solutions website: navy and gold design with the line People, Partnerships, Performance."
    >
      <div className="flex items-center justify-between border-b border-[#C9A24B]/30 px-5 py-3" aria-hidden="true">
        <span className="text-sm font-semibold tracking-[0.2em] text-[#C9A24B]">DRIFT</span>
        <span className="flex gap-3">
          {[28, 36, 32, 24].map((w, i) => (
            <span key={i} className="h-1 rounded-full bg-white/25" style={{ width: w }} />
          ))}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center px-6 sm:px-8" aria-hidden="true">
        <p className="text-[0.625rem] font-medium tracking-[0.3em] text-[#C9A24B]">PEOPLE | PARTNERSHIPS | PERFORMANCE</p>
        <p className="mt-3 text-xl font-semibold leading-tight text-white sm:text-2xl">
          Doing It Right
          <br />
          First Time
        </p>
        <span className="mt-4 h-0.5 w-12 bg-[#C9A24B]" />
      </div>
    </div>
  );
}
