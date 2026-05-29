"use client";

import { useState } from "react";
import Image from "next/image";

const pathways = [
  {
    label: "1 . PERFORMANCE — For training to output.",
    disciplines: [
      "Functional Training — CrossFit, HYROX, high-intensity conditioning.",
      "Strength Sports — Olympic lifting, powerlifting, barbell-focused training.",
      "Sports Performance — Combat sports, field and court athletes (basketball, soccer, football, cyclists, ultimate frisbee, more).",
      "Youth Athletic Development — Teen athletes, sport-specific programming, return-to-play.",
    ],
  },
  {
    label: "2 . RESILIENCE — For coming back.",
    disciplines: [
      "Corrective Exercise — addressing movement dysfunction and compensation patterns.",
      "Injury Rehabilitation — return-to-training post-surgery or acute injury.",
      "Mobility & Stability — improving range of motion and joint health.",
      "Chronic Pain Management — reducing pain through progressive load and coaching.",
    ],
  },
  {
    label: "3 . LONGEVITY — For the long game.",
    disciplines: [
      "Metabolic Conditioning — sustained cardiovascular health and VO2 max.",
      "Hormonal Optimisation — training for endocrine and metabolic function.",
      "Body Composition — lean mass building, fat loss, long-term physique management.",
      "Healthy Aging — building resilience and independence across decades.",
    ],
  },
];

export default function PathwaysSection() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section className="bg-[#FAF6F2]">
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-[107px]"
        style={{ paddingTop: "80px", paddingBottom: "80px" }}
      >
        <div className="grid lg:grid-cols-[580fr_620fr] gap-12 items-start">

          {/* Left — image */}
          <div className="relative overflow-hidden" style={{ height: "631px" }}>
            <Image
              src="/images/how-it-works/hiw-pathways-panel.jpg"
              alt="Training pathways"
              fill
              className="object-cover"
            />
          </div>

          {/* Right — header + accordion */}
          <div>
            <p
              className="text-[#FD710A] text-[25px] font-medium mb-3"
              style={{ fontFamily: "var(--font-league-spartan)", lineHeight: "23px" }}
            >
              Pathways
            </p>
            <h2
              className="text-[#2C2E3A] leading-[0.88] mb-4 text-[clamp(48px,6vw,85px)]"
              style={{ fontFamily: "var(--font-bebas-neue)" }}
            >
              Three Paths. One System.
            </h2>
            <p
              className="text-[#474747] text-[20px] mb-8"
              style={{ fontFamily: "var(--font-league-spartan)" }}
            >
              Pick your primary. Our coaching team handles the rest.
            </p>

            {pathways.map(({ label, disciplines }, i) => (
              <div key={i}>
                <div className="border-t border-[#BABABA]" />
                <button
                  onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                  className="w-full flex items-center justify-between py-4 text-left gap-4"
                >
                  <span
                    className="text-[#2C2E3A] leading-[1.1] text-[clamp(22px,2.8vw,40px)] font-normal"
                    style={{ fontFamily: "var(--font-bebas-neue)" }}
                  >
                    {label}
                  </span>
                  <div className="shrink-0 flex items-center justify-center w-[56px] h-[32px] border border-[#999]">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <rect x="0" y="7" width="16" height="2" fill="#2C2E3A" />
                      {openIdx !== i && <rect x="7" y="0" width="2" height="16" fill="#2C2E3A" />}
                    </svg>
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIdx === i ? "max-h-80 pb-6" : "max-h-0"
                  }`}
                >
                  <ul className="space-y-2">
                    {disciplines.map((d) => (
                      <li key={d} className="flex items-start gap-3">
                        <span className="text-[#FD710A] mt-1 shrink-0">—</span>
                        <p
                          className="text-[#474747] text-[15px] leading-[1.6]"
                          style={{ fontFamily: "var(--font-dm-sans)" }}
                        >
                          {d}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            <div className="border-t border-[#BABABA]" />
          </div>

        </div>
      </div>
    </section>
  );
}
