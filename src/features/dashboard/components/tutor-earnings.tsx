import { Button } from "@/components/ui";

export function TutorEarnings() {
  return (
    <section aria-labelledby="tutor-earnings-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1
            id="tutor-earnings-title"
            className="font-display text-5xl font-bold tracking-tight text-ink"
          >
            Earnings
          </h1>
        </div>
      </div>


      <section
        aria-label="Next class"
        className="mt-3 flex flex-col gap-5 rounded-feature bg-brand-950 px-6 py-4 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-5"
      >
        <div className="min-w-0">
          <p className="text-sm font-thin text-white/60">Available Balance</p>
          <p className="font-display text-xl font-bold">$850.00</p>
        </div>
        <Button size="sm">
          Withdraw
        </Button>
      </section>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          { label: "Pending", value: "$1,250" },
          { label: "Total earned", value: "$8,420" },
          { label: "Platform Fees (this month)", value: "-$1,250" },
        ].map((summary) => (
          <div
            key={summary.label}
            className="rounded-card border border-border bg-surface p-5 shadow-card"
          >
            <p className="font-display text-3xl font-bold text-ink">
              {summary.value}
            </p>

            <p className="mt-2 text-sm text-muted">{summary.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <h2>Recent Transactions</h2>

        <div className="mt-2 overflow-hidden rounded-card border border-border bg-surface shadow-card">
          {[1, 2, 3, 4].map(item => (
            <div key={item} className="flex w-full items-center justify-between border-b border-border bg-white px-5 py-3">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium leading-5 text-[#17343B]">SAT Math Preparation — John D.</span>
                <span className="text-xs leading-4 text-[#668087]">Aug 14</span>
              </div>
              <span className="text-sm font-medium text-green-600">+$30.00</span>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}