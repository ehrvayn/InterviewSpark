"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { FaArrowRight, FaMicrochip, FaRobot, FaUserTie } from "react-icons/fa6";
import { GiProgression } from "react-icons/gi";
import { MdFeedback, MdSecurity } from "react-icons/md";
import LoginContainer from "@/components/LoginContainer";
import RegisterContainer from "@/components/registerContainer";
import { useRegister } from "@/context/RegisterContext";
import Logo from "@/assets/img/InterviewSparkLogo.png";

const HERO_CARDS = [
  {
    icon: <FaMicrochip size={16} />,
    title: "Logic Synthesis",
    desc: "Fine-tuned models trained on real-world hiring data to simulate actual engineering and systems roles.",
  },
  {
    icon: <MdSecurity size={16} />,
    title: "Feedback Loop",
    desc: "Objective assessment of your technical accuracy, behavioral alignment, and communication clarity.",
  },
];

const FEATURES = [
  {
    icon: <FaRobot size={18} />,
    title: "Adaptive Logic",
    desc: "AI that adjusts its follow-up questions based on the technical depth of your previous answer.",
  },
  {
    icon: <MdFeedback size={18} />,
    title: "Semantic Analysis",
    desc: "Direct evaluation of your reasoning structure and how effectively you solve complex problems.",
  },
  {
    icon: <FaUserTie size={18} />,
    title: "Industry Alignment",
    desc: "Scenario-based modules built for Developers, IT Auditors, and Systems Architects.",
  },
  {
    icon: <GiProgression size={18} />,
    title: "Delta Reporting",
    desc: "Automated tracking of your response quality improvement over multiple mock sessions.",
  },
];

const VIEW_W = 1440;
const VIEW_H = 640;

function buildWaveLines(lineCount: number, pointCount: number) {
  return Array.from({ length: lineCount }, (_, i) => {
    const points = Array.from({ length: pointCount }, (_, x) => {
      const px = (x / (pointCount - 1)) * VIEW_W;
      const py =
        VIEW_H / 2 +
        Math.sin(x / 7 + i * 0.3) * (70 + i * 2.5) +
        (i - lineCount / 2) * 6;
      return `${px.toFixed(1)} ${py.toFixed(1)}`;
    });
    return `M${points.join(" L")}`;
  });
}

function useBreakpoint() {
  const [width, setWidth] = useState(1440);

  useEffect(() => {
    const update = () => setWidth(window.innerWidth);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return width;
}

function WaveBackground() {
  const width = useBreakpoint();

  const { lineCount, pointCount } = useMemo(() => {
    if (width < 640) return { lineCount: 10, pointCount: 41 };
    if (width < 1024) return { lineCount: 16, pointCount: 61 };
    return { lineCount: 22, pointCount: 81 };
  }, [width]);

  const lines = useMemo(
    () => buildWaveLines(lineCount, pointCount),
    [lineCount, pointCount],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(255,255,255,0.06),transparent_60%)]" />
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMid slice"
        className="wave-drift absolute left-[-3%] top-0 h-full w-[106%] text-white"
        aria-hidden="true"
      >
        {lines.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={width < 640 ? 1.5 : 1}
            vectorEffect="non-scaling-stroke"
            opacity={0.06 + (i / lineCount) * 0.22}
          />
        ))}
      </svg>
    </div>
  );
}

export default function Landing() {
  const { showRegister } = useRegister();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-hidden bg-neutral-950 font-sans text-white selection:bg-white/20"
    >
      <style>{`
        .outline-text {
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.35);
        }
        @keyframes wave-drift {
          from { transform: translate3d(-1.5%, 0, 0); }
          to { transform: translate3d(1.5%, 0, 0); }
        }
        .wave-drift {
          animation: wave-drift 18s ease-in-out infinite alternate;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .wave-drift { animation: none; }
        }
      `}</style>

      <WaveBackground />

      <header className="sticky top-0 z-50 border-b border-white/5 bg-neutral-950/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <a href="#top" className="flex items-center gap-3">
            <Image
              src={Logo}
              alt="InterviewSpark logo"
              width={32}
              height={32}
              className="rounded-lg object-cover"
            />
            <span className="text-sm font-black uppercase tracking-tight">
              InterviewSpark
            </span>
          </a>
        </div>
      </header>

      <main>
        <section className="relative z-10 mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 sm:gap-16 lg:grid-cols-12 lg:py-0">
          <div className="lg:col-span-7 xl:col-span-8">
            <h1 className="mt-8 text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl xl:text-7xl">
              Master the <span className="text-neutral-500">Technical</span>
              <br />
              Interview <span className="outline-text">Stack.</span>
            </h1>

            <p className="mt-8 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">
              Skip the generic practice. Answer role-specific questions by text
              or voice and get scored on clarity, confidence, relevance, and
              technical depth.
            </p>

            <div className="mt-16 grid max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {HERO_CARDS.map((card) => (
                <div key={card.title} className="bg-neutral-950/80 p-6">
                  <div className="mb-3 flex items-center gap-2 text-neutral-300">
                    {card.icon}
                    <span className="text-[10px] font-bold uppercase tracking-widest">
                      {card.title}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-400">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            id="auth"
            className="w-full scroll-mt-24 lg:col-span-5 xl:col-span-4"
          >
            {showRegister ? <RegisterContainer /> : <LoginContainer />}
          </div>
        </section>

        <section
          id="features"
          className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-6 py-24 lg:py-32"
        >
          <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-neutral-500">
                Engine Architecture
              </p>
              <h2 className="mt-4 text-4xl font-black uppercase leading-none tracking-tight sm:text-6xl">
                Predictive
                <br />
                Assessment
              </h2>
            </div>
            <p className="max-w-sm border-l border-white/10 pl-6 text-sm leading-relaxed text-neutral-400">
              Skip the generic practice. Our platform benchmarks your responses
              against industry-standard requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, idx) => (
              <div
                key={f.title}
                className="group relative bg-neutral-950 p-8 transition-colors duration-300 hover:bg-neutral-900"
              >
                <span className="absolute right-6 top-6 font-mono text-xs text-neutral-700">
                  0{idx + 1}
                </span>
                <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-neutral-300 transition-colors group-hover:border-white/30 group-hover:text-white">
                  {f.icon}
                </div>
                <h3 className="mb-3 text-[11px] font-bold uppercase tracking-widest">
                  {f.title}
                </h3>
                <p className="text-xs leading-relaxed text-neutral-400">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-neutral-950 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <div className="text-[12px] font-bold uppercase tracking-wider text-white">
              InterviewSpark
            </div>
            <div className="text-[10px] font-medium uppercase tracking-wider text-neutral-500">
              Engineering & Systems Interview Simulation
            </div>
          </div>
          <div className="text-[10px] font-medium uppercase tracking-wider text-neutral-600">
            © 2026 InterviewSpark • All rights reserved
          </div>
        </div>
      </footer>
    </div>
  );
}