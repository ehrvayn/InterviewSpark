"use client";
import { useRouter } from "next/navigation";
import { useInterview } from "@/context/InterviewContext";
import { useState, useEffect } from "react";
import { FaArrowRight, FaFilter } from "react-icons/fa6";
import Loading from "@/components/Loading";

const typeStyle: Record<string, string> = {
  technical: "bg-neutral-500/20 text-neutral-300 border-neutral-500/40",
  behavioral: "bg-neutral-500/20 text-neutral-300 border-neutral-500/40",
  "case-study": "bg-neutral-500/20 text-neutral-300 border-neutral-500/40",
};

const getScoreVariant = (_s: number | string) => ({
  bg: "bg-neutral-500/15",
  text: "text-neutral-300",
  border: "border-neutral-500/30",
});

const getBarColor = (_s: number) => "bg-neutral-500";

const previewSkills = [
  { label: "Clarity", width: "42%" },
  { label: "Confidence", width: "64%" },
  { label: "Relevance", width: "31%" },
];

function EmptyJourney({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative overflow-hidden rounded-4xl border border-neutral-700/50 bg-neutral-900/60 backdrop-blur-sm">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-neutral-600/10 blur-3xl"
      />
      <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:p-12">
        <div className="max-w-xl">
          <h2 className="font-mono text-3xl font-bold uppercase leading-[1.1] tracking-tight text-white sm:text-4xl">
            No sessions on record.
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-400">
            Complete your first practice interview and this space fills up with
            your scores, strongest competencies, and full session history.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              onClick={onStart}
              className="group inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-6 py-3 text-sm font-bold text-black transition-all duration-300 hover:bg-white/80 hover:shadow-lg hover:shadow-neutral-500/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Start Your First Session
              <FaArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
              Text or voice · Instant scoring
            </span>
          </div>
        </div>

        <div aria-hidden="true" className="relative">
          <div className="rounded-2xl border border-neutral-700/50 bg-neutral-950/60 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4 border-b border-neutral-800 pb-4">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Report Preview
              </span>
              <span className="rounded border border-neutral-700/60 bg-neutral-800/40 px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-widest text-neutral-500">
                No Data
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 py-5">
              {["Score", "Best", "Avg"].map((label) => (
                <div
                  key={label}
                  className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-3"
                >
                  <p className="font-mono text-[9px] uppercase tracking-widest text-neutral-600">
                    {label}
                  </p>
                  <p className="mt-2 font-mono text-xl font-bold text-neutral-700">
                    --
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-4 border-t border-neutral-800 pt-5">
              {previewSkills.map((skill) => (
                <div key={skill.label}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-neutral-500">
                      {skill.label}
                    </span>
                    <span className="font-mono text-[10px] text-neutral-700">
                      --
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-neutral-800/80">
                    <div
                      className="h-full rounded-full bg-neutral-700/60"
                      style={{ width: skill.width }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-3 border-t border-neutral-800 pt-5">
              <div className="h-9 w-9 shrink-0 rounded-lg border border-neutral-800 bg-neutral-900" />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="h-2.5 w-28 max-w-full rounded-full bg-neutral-800" />
                <div className="h-2 w-20 max-w-full rounded-full bg-neutral-900" />
              </div>
              <div className="h-6 w-16 shrink-0 rounded border border-neutral-800 bg-neutral-900" />
            </div>
          </div>

          <p className="mt-3 text-right font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-600">
            Example Report Layout
          </p>
        </div>
      </div>
    </div>
  );
}

export default function MyJourney() {
  const router = useRouter();
  const { allInterviews, isLoading, interviewsLoading } = useInterview();
  const [sortBy, setSortBy] = useState<
    "Newest" | "Highest Score" | "Lowest Score" | "Role"
  >("Newest");
  const [openSort, setOpenSort] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const calculateAverage = (key: string) => {
    if (!allInterviews?.length) return 0;
    const valid = allInterviews.filter((h: any) => h[key] !== null);
    if (!valid.length) return 0;
    return (
      valid.reduce((acc, curr: any) => acc + Number(curr[key] || 0), 0) /
      valid.length
    );
  };

  const skills = [
    { skill: "Clarity", score: calculateAverage("clarity") },
    { skill: "Confidence", score: calculateAverage("confidence") },
    { skill: "Relevance", score: calculateAverage("relevance") },
    { skill: "Communication", score: calculateAverage("communication") },
    { skill: "Conciseness", score: calculateAverage("conciseness") },
    { skill: "Technical Depth", score: calculateAverage("technical_depth") },
  ];

  const topRole = (allInterviews || []).reduce(
    (acc, { role }) => {
      if (role) acc[role] = (acc[role] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  const roleEntries = Object.entries(topRole).sort((a, b) => b[1] - a[1]);
  const mostCommonRole = roleEntries.length > 0 ? roleEntries[0][0] : "None";
  const bestScore =
    allInterviews.length > 0
      ? Math.max(...allInterviews.map((h: any) => Number(h.overall_score || 0)))
      : 0;
  const avgOverallScore =
    allInterviews.length > 0
      ? (
          allInterviews.reduce(
            (acc, h: any) => acc + Number(h.overall_score || 0),
            0,
          ) / allInterviews.length
        ).toFixed(1)
      : "0.0";

  const getSortedInterviews = () => {
    const sorted = [...allInterviews];
    if (sortBy === "Highest Score")
      return sorted.sort(
        (a, b) => Number(b.overall_score) - Number(a.overall_score),
      );
    if (sortBy === "Lowest Score")
      return sorted.sort(
        (a, b) => Number(a.overall_score) - Number(b.overall_score),
      );
    if (sortBy === "Role")
      return sorted.sort((a, b) => (a.role || "").localeCompare(b.role || ""));
    return sorted.sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    );
  };

  const sortedInterviews = getSortedInterviews();

  if (isLoading || interviewsLoading) {
    return <Loading />;
  }

  const statCards = [
    { label: "Total Sessions", val: allInterviews.length, accent: false },
    { label: "Best Score", val: bestScore.toFixed(1), accent: true },
    { label: "Average Score", val: avgOverallScore, accent: false },
    { label: "Primary Role", val: mostCommonRole, accent: false },
  ];

  return (
    <div className="min-h-dvh w-full text-neutral-100 px-4 pt-20 pb-10 sm:px-6 lg:pl-80 lg:pr-10 lg:pt-12 ">
      <div className="mx-auto w-full max-w-7xl min-w-0">
        <header className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between lg:mb-12">
          <h1 className="min-w-0 wrap-break-word font-mono text-4xl font-bold uppercase text-white sm:text-5xl">
            Your Journey
          </h1>

          {allInterviews.length > 0 && (
            <button
              onClick={() => router.push("/interview")}
              className="group inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-black transition-all duration-300 hover:bg-white/80 hover:shadow-lg hover:shadow-neutral-500/30 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              <span>New Session</span>
              <FaArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          )}
        </header>

        {allInterviews.length > 0 ? (
          <div className="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-5">
            <div className="flex min-w-0 flex-col gap-6 xl:col-span-3">
              <div className="grid grid-cols-2">
                {statCards.map((stat) => (
                  <div
                    key={stat.label}
                    className={`group min-w-0 border p-4 backdrop-blur-sm transition-all duration-300 hover:shadow-lg sm:p-6 ${
                      stat.accent
                        ? "border-neutral-500/30 bg-neutral-500/10 hover:border-neutral-500/50 hover:shadow-neutral-500/20"
                        : "border-neutral-700/50 bg-neutral-800/40 hover:border-neutral-600/50 hover:shadow-neutral-700/20"
                    }`}
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-neutral-400 sm:text-xs">
                      {stat.label}
                    </p>
                    <p
                      className={`mt-2 truncate font-mono text-2xl font-bold sm:mt-3 sm:text-3xl ${
                        stat.accent ? "text-neutral-300" : "text-white"
                      }`}
                    >
                      {stat.val}
                    </p>
                  </div>
                ))}
              </div>

              <div className="min-w-0 rounded-xl border border-neutral-700/50 bg-neutral-800/40 p-4 backdrop-blur-sm sm:p-6">
                <h2 className="mb-6 text-sm font-bold uppercase tracking-wide text-white">
                  Core Competencies
                </h2>
                <div className="space-y-5">
                  {skills.map((s) => {
                    const variant = getScoreVariant(s.score);
                    return (
                      <div key={s.skill} className="group min-w-0">
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <span className="min-w-0 truncate text-xs font-semibold text-neutral-300 transition-colors group-hover:text-white">
                            {s.skill}
                          </span>
                          <span
                            className={`shrink-0 font-mono text-sm font-bold ${variant.text}`}
                          >
                            {s.score.toFixed(1)}
                          </span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                          <div
                            className={`h-full transition-all duration-1000 ${getBarColor(s.score)}`}
                            style={{ width: `${s.score * 10}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <section className="flex min-w-0 flex-col gap-4 xl:col-span-2">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-lg font-bold text-white">
                  Session History
                </h2>
                <div className="relative">
                  <button
                    onClick={() => setOpenSort(!openSort)}
                    className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-neutral-700/50 bg-neutral-800/20 px-4 py-2 text-sm font-medium text-neutral-300 transition-all hover:border-neutral-600/50 hover:bg-neutral-800/60 hover:text-white sm:w-auto"
                  >
                    <FaFilter className="h-4 w-4" />
                    {sortBy}
                  </button>
                  {openSort && (
                    <div className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-lg border border-neutral-700 bg-neutral-800 shadow-xl">
                      {["Newest", "Highest Score", "Lowest Score", "Role"].map(
                        (o) => (
                          <button
                            key={o}
                            onClick={() => {
                              setSortBy(o as typeof sortBy);
                              setOpenSort(false);
                            }}
                            className="min-h-11 w-full cursor-pointer px-4 py-2.5 text-left text-sm text-neutral-300 transition-all hover:bg-neutral-600 hover:text-white"
                          >
                            {o}
                          </button>
                        ),
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex max-h-[60dvh] min-h-0 flex-col gap-3 overflow-y-auto pr-1 xl:max-h-[calc(100dvh-16rem)]">
                {sortedInterviews.map((h, i) => {
                  const scoreVariant = getScoreVariant(h.overall_score);
                  return (
                    <div
                      key={h.id ?? i}
                      role="button"
                      tabIndex={0}
                      onClick={() => router.push(`/interview/result/${h.id}`)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          router.push(`/interview/result/${h.id}`);
                        }
                      }}
                      aria-label={`View result for ${h.role || "interview"}`}
                      className={`group flex min-w-0 cursor-pointer flex-col gap-3 rounded-lg border p-4 backdrop-blur-sm transition-all hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex-row sm:items-center sm:justify-between sm:p-5 ${scoreVariant.border} ${scoreVariant.bg}`}
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-4">
                        <div
                          className={`shrink-0 font-mono text-2xl font-bold ${scoreVariant.text}`}
                        >
                          {Number(h.overall_score).toFixed(1)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-sm font-bold text-white transition-colors group-hover:text-neutral-300">
                            {h.role || "General"}
                          </h3>
                          <p className="mt-1 truncate text-xs text-neutral-400">
                            {h.company || "General"} •{" "}
                            {new Date(h.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`w-fit shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold ${typeStyle[h.interview_type?.toLowerCase()] || "border-neutral-600/30 bg-neutral-700/30 text-neutral-300"}`}
                      >
                        {h.interview_type}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        ) : (
          <EmptyJourney onStart={() => router.push("/interview")} />
        )}
      </div>
    </div>
  );
}
