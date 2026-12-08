import React, { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

export const medicalWeightLossForLongTermHealthAndWhyFollowUpCareMattersMeta = {
  title:
    "Medical Weight Loss for Long-Term Health and Why Follow-Up Care Matters",
  metaTitle: "Medical Weight Loss Follow-Up Care: Prevent Regain",
  slug: "medical-weight-loss-for-long-term-health-and-why-follow-up-care-matters",
  description:
    "Ongoing follow-up visits use lower maintenance doses, protein targets, and lab checks to lock in weight loss. Quitting without a plan undoes months of progress.",
  image:
    "/images/static-blogs/medical-weight-loss-for-long-term-health-follow-up-care.webp",
  altText:
    "Smiling female patient consulting with a doctor holding a tablet beside a measuring tape and green apple in a clinic.",
  imageTitle: "Medical Weight Loss for Long-Term Health & Follow-Up Care",
  imageDescription:
    "Learn how physician-supervised medical weight loss supports long-term health and why ongoing follow-up care is essential for sustainable results.",
  caption:
    "Discover how ongoing medical follow-up care helps patients maintain sustainable weight loss and improve long-term health.",
  category: "Medical Weight Loss",
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  canonicalUrl:
    "https://www.medicalweightlosstampa.com/the-wellness-journal/medical-weight-loss-for-long-term-health-and-why-follow-up-care-matters",
};

const keyTakeaways = [
  "About 65% of adults without type 2 diabetes stop GLP-1 medication within a year.",
  "Visits catch what a scale misses, such as muscle loss and blood pressure medicine that no longer fits.",
  "Many programs see you every few weeks at first, then space visits out.",
  "A lower maintenance dose can be an alternative to stopping outright.",
];

const keyStats = [
  {
    value: "64.8%",
    description:
      "of adults without type 2 diabetes stopped GLP-1 medication within one year",
    bgClass: "bg-[#0B5563]",
  },
  {
    value: "14.0%",
    description:
      "of body weight regained over 52 weeks after tirzepatide was withdrawn",
    bgClass: "bg-[#F26B5B]",
  },
  {
    value: "29.6%",
    description: "of Florida adults lived with obesity in 2024",
    bgClass: "bg-[#0B5563]",
  },
  {
    value: "67%",
    description:
      "of the placebo group received rescue treatment in SURMOUNT MAINTAIN",
    bgClass: "bg-[#F26B5B]",
  },
];

const followUpScheduleRows = [
  {
    stage: "Titration",
    window: "First 4 to 8 weeks",
    covers: "Tolerance, nausea, hydration, dose steps",
    why: "A rough first month is an easy reason to quit",
  },
  {
    stage: "Active loss",
    window: "Months 2 to 6",
    covers:
      "Protein intake, strength work, blood pressure and glucose, a full medication review",
    why: "Protects lean tissue and keeps other prescriptions in step",
  },
  {
    stage: "Plateau",
    window: "Months 6 to 12",
    covers: "Dose strategy, sleep, appetite patterns, nutrition coaching",
    why: "Keeps a stall from turning into quitting",
  },
  {
    stage: "Maintenance",
    window: "Beyond year one",
    covers: "Dose review, labs, weight trend, a written maintenance plan",
    why: "Regain shows early in the trend line, and early is cheap to fix",
  },
];

const surmountMaintainBars = [
  { label: "Full dose", value: 21.9, color: "#0B5563" },
  { label: "Reduced to 5 mg", value: 16.6, color: "#65B3B5" },
  { label: "Switched to placebo", value: 9.9, color: "#F26B5B" },
];

const maintenanceHabits = [
  "Keep protein up, strength train a couple of times a week, and weigh in weekly.",
  "A common rule of thumb is to call your clinic when your weight rises about five pounds.",
  "Make any dose change with your prescriber, since they hold your trend line.",
];

const clinicSelectionPoints = [
  {
    lead: "A physician who understands your health history:",
    body: "Weight loss treatment involves more than your current weight. Your provider should review your medical history, existing conditions, medications, and potential health risks before recommending a treatment plan.",
  },
  {
    lead: "Follow-up that continues beyond the first few weeks:",
    body: "Ask how often you'll meet with your care team. Regular check-ins help track your response to medication, address side effects, and adjust your treatment as your health and weight change.",
  },
  {
    lead: "Nutrition guidance you can actually follow:",
    body: "Eating less isn't enough. Your body still needs protein, essential nutrients, and balanced meals to preserve muscle and support overall health during weight loss.",
  },
  {
    lead: "A maintenance plan for life after weight loss:",
    body: "Ask whether the clinic offers ongoing visits, reviews medication needs, and helps you manage weight changes after reaching your goal. The aim is not just to lose weight. You need to have a realistic plan to keep it off.",
  },
];

const faqJsonLdEntries = [
  {
    question: "What are common side effects of semaglutide and tirzepatide?",
    answer:
      "Nausea, vomiting, diarrhea, and constipation are the most common, and they often show up when the dose goes up. Tell your clinician about symptoms that are severe, since a dose adjustment often helps.",
  },
  {
    question: "What should I do if I miss a dose while traveling?",
    answer:
      "Contact your clinic for instructions, since the right move depends on the medication and how long ago the dose was due. After a longer gap, your prescriber may restart you at a lower dose.",
  },
  {
    question: "Can I restart weight loss medication if the weight comes back?",
    answer:
      "Yes, many people do. In the large US study cited above, about 36 to 47% restarted within a year of stopping. Your prescriber decides whether the same dose still fits.",
  },
  {
    question: "How much does medical weight loss cost in Tampa?",
    answer:
      "Cost varies based on the medication and dose. The visit schedule and insurance coverage can also be different depending on your plan.",
  },
];

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://www.medicalweightlosstampa.com/the-wellness-journal/medical-weight-loss-for-long-term-health-and-why-follow-up-care-matters#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.medicalweightlosstampa.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "The Wellness Journal",
          item: "https://www.medicalweightlosstampa.com/the-wellness-journal",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Medical Weight Loss for Long-Term Health and Why Follow-Up Care Matters",
          item:
            "https://www.medicalweightlosstampa.com/the-wellness-journal/medical-weight-loss-for-long-term-health-and-why-follow-up-care-matters",
        },
      ],
    },
    {
      "@type": "BlogPosting",
      "@id":
        "https://www.medicalweightlosstampa.com/the-wellness-journal/medical-weight-loss-for-long-term-health-and-why-follow-up-care-matters#blogposting",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id":
          "https://www.medicalweightlosstampa.com/the-wellness-journal/medical-weight-loss-for-long-term-health-and-why-follow-up-care-matters",
      },
      headline:
        "Medical Weight Loss for Long-Term Health and Why Follow-Up Care Matters",
      name: "Medical Weight Loss Follow-Up Care: Prevent Regain",
      description:
        "Ongoing follow-up visits use lower maintenance doses, protein targets, and lab checks to lock in weight loss. Quitting without a plan undoes months of progress.",
      url:
        "https://www.medicalweightlosstampa.com/the-wellness-journal/medical-weight-loss-for-long-term-health-and-why-follow-up-care-matters",
      image: {
        "@type": "ImageObject",
        url:
          "https://www.medicalweightlosstampa.com/images/static-blogs/medical-weight-loss-for-long-term-health-follow-up-care.webp",
      },
      isPartOf: {
        "@type": "Blog",
        "@id":
          "https://www.medicalweightlosstampa.com/the-wellness-journal#blog",
        name: "The Wellness Journal",
        url: "https://www.medicalweightlosstampa.com/the-wellness-journal",
      },
      about: {
        "@type": "Thing",
        name: "Medical Weight Loss Follow-Up Care and Long-Term Weight Maintenance",
      },
      keywords: [
        "medical weight loss follow-up care",
        "prevent weight regain after GLP-1",
        "SURMOUNT MAINTAIN trial",
        "semaglutide tirzepatide maintenance dose",
        "long-term medical weight loss Tampa",
        "physician-supervised weight loss Tampa",
        "stopping GLP-1 weight regain",
        "medical weight loss clinic Tampa",
        "Dr. Emily Devol Webster",
        "Medical Weight Loss Tampa",
      ],
      author: {
        "@type": "Organization",
        name: "Medical Weight Loss Tampa Clinical Team",
        url: "https://www.medicalweightlosstampa.com/",
      },
      publisher: {
        "@type": "Organization",
        name: "Medical Weight Loss Tampa",
        url: "https://www.medicalweightlosstampa.com/",
        logo: {
          "@type": "ImageObject",
          url: "https://www.medicalweightlosstampa.com/images/hero/logo.png",
        },
      },
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://www.medicalweightlosstampa.com/the-wellness-journal/medical-weight-loss-for-long-term-health-and-why-follow-up-care-matters#faq",
      url:
        "https://www.medicalweightlosstampa.com/the-wellness-journal/medical-weight-loss-for-long-term-health-and-why-follow-up-care-matters",
      mainEntity: faqJsonLdEntries.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

const ExternalLink = ({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="nofollow noopener noreferrer"
    className={
      className ||
      "font-bold text-[#0B5563] underline decoration-[#0B5563]/50 underline-offset-4 transition-colors hover:text-[#F26B5B]"
    }
  >
    {children}
  </a>
);

const InternalLink = ({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) => (
  <Link
    href={href}
    className={
      className ||
      "font-bold text-[#0B5563] underline decoration-[#0B5563]/50 underline-offset-4 transition-colors hover:text-[#F26B5B]"
    }
  >
    {children}
  </Link>
);

const ModeledWeightRegainChart = () => {
  const chartLeft = 64;
  const chartRight = 674;
  const chartTop = 44;
  const chartBottom = 278;
  const chartWidth = chartRight - chartLeft;
  const chartHeight = chartBottom - chartTop;
  const maxVal = 14.8;
  const yTicks = [0, 2, 4, 6, 8, 10, 12, 14];
  const months = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  const toX = (m: number) => chartLeft + (m / 12) * chartWidth;
  const toY = (val: number) => chartBottom - (val / maxVal) * chartHeight;

  const semaPoints = months.map((m) => ({
    m,
    val: (11.6 * m) / 12,
  }));
  const tirzPoints = months.map((m) => ({
    m,
    val: (14.0 * m) / 12,
  }));

  const semaLine = semaPoints
    .map((p) => `${toX(p.m).toFixed(1)},${toY(p.val).toFixed(1)}`)
    .join(" ");
  const tirzLine = tirzPoints
    .map((p) => `${toX(p.m).toFixed(1)},${toY(p.val).toFixed(1)}`)
    .join(" ");

  const areaPolygon = [
    ...tirzPoints.map((p) => `${toX(p.m).toFixed(1)},${toY(p.val).toFixed(1)}`),
    ...[...semaPoints]
      .reverse()
      .map((p) => `${toX(p.m).toFixed(1)},${toY(p.val).toFixed(1)}`),
  ].join(" ");

  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-[#D6DDDF] bg-white p-4 sm:p-6 shadow-sm">
      <div className="w-full">
        <svg
          viewBox="0 0 700 340"
          role="img"
          aria-label="Title: Line chart of modeled weight regain over twelve months after stopping semaglutide or tirzepatide - Description: Line chart of modeled weight regain over twelve months after stopping semaglutide or tirzepatide"
          className="w-full h-auto"
        >
          <title>Modeled weight regain across the first year</title>
          <desc>
            Line chart showing modeled body weight regained over 12 months after
            stopping medication: Semaglutide reaches 11.6% and Tirzepatide
            reaches 14.0% by month 12.
          </desc>

          {/* Chart Title */}
          <text
            x={chartLeft - 8}
            y={24}
            fontSize="16"
            fontWeight="700"
            fill="#0F2027"
            fontFamily="sans-serif"
          >
            Modeled weight regain across the first year
          </text>

          {/* Horizontal grid lines and Y ticks */}
          {yTicks.map((tick) => {
            const y = toY(tick);
            return (
              <g key={tick}>
                <line
                  x1={chartLeft}
                  y1={y}
                  x2={chartRight}
                  y2={y}
                  stroke="#DCE5E7"
                  strokeWidth={1}
                  strokeDasharray="2 2"
                />
                <line
                  x1={chartLeft - 5}
                  y1={y}
                  x2={chartLeft}
                  y2={y}
                  stroke="#5B6B70"
                  strokeWidth={1}
                />
                <text
                  x={chartLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="12"
                  fill="#1F2D33"
                  fontFamily="sans-serif"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Axes */}
          <line
            x1={chartLeft}
            y1={chartTop - 4}
            x2={chartLeft}
            y2={chartBottom + 10}
            stroke="#8BA0A6"
            strokeWidth={1.2}
          />
          <line
            x1={chartLeft}
            y1={chartBottom + 10}
            x2={chartRight + 6}
            y2={chartBottom + 10}
            stroke="#8BA0A6"
            strokeWidth={1.2}
          />

          {/* X-axis ticks */}
          {months.map((m) => {
            const x = toX(m);
            return (
              <g key={m}>
                <line
                  x1={x}
                  y1={chartBottom + 10}
                  x2={x}
                  y2={chartBottom + 15}
                  stroke="#5B6B70"
                  strokeWidth={1}
                />
                <text
                  x={x}
                  y={chartBottom + 30}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#1F2D33"
                  fontFamily="sans-serif"
                >
                  {m}
                </text>
              </g>
            );
          })}

          {/* Axis Labels */}
          <text
            x={20}
            y={(chartTop + chartBottom) / 2}
            textAnchor="middle"
            fontSize="13"
            fill="#1F2D33"
            fontFamily="sans-serif"
            transform={`rotate(-90 20 ${(chartTop + chartBottom) / 2})`}
          >
            Body weight regained (%)
          </text>
          <text
            x={(chartLeft + chartRight) / 2}
            y={330}
            textAnchor="middle"
            fontSize="13"
            fill="#1F2D33"
            fontFamily="sans-serif"
          >
            Months after stopping medication
          </text>

          {/* Shaded range band */}
          <polygon points={areaPolygon} fill="#65B3B5" fillOpacity={0.28} />

          {/* Lines */}
          <polyline
            fill="none"
            stroke="#0B5563"
            strokeWidth={3}
            points={semaLine}
          />
          <polyline
            fill="none"
            stroke="#F26B5B"
            strokeWidth={3}
            points={tirzLine}
          />

          {/* Data markers */}
          {semaPoints.map((p) => (
            <circle
              key={`sema-${p.m}`}
              cx={toX(p.m)}
              cy={toY(p.val)}
              r={3.5}
              fill="#0B5563"
            />
          ))}
          {tirzPoints.map((p) => (
            <circle
              key={`tirz-${p.m}`}
              cx={toX(p.m)}
              cy={toY(p.val)}
              r={3.5}
              fill="#F26B5B"
            />
          ))}

          {/* Legend */}
          <g transform={`translate(${chartLeft + 12}, ${chartTop + 6})`}>
            <rect
              x={0}
              y={0}
              width={22}
              height={11}
              fill="#65B3B5"
              fillOpacity={0.35}
              stroke="#65B3B5"
              strokeWidth={0.8}
            />
            <text
              x={30}
              y={10}
              fontSize="12"
              fill="#1F2D33"
              fontFamily="sans-serif"
            >
              Range between the two drugs
            </text>

            <line
              x1={0}
              y1={24}
              x2={22}
              y2={24}
              stroke="#0B5563"
              strokeWidth={3}
            />
            <circle cx={11} cy={24} r={3} fill="#0B5563" />
            <text
              x={30}
              y={28}
              fontSize="12"
              fill="#1F2D33"
              fontFamily="sans-serif"
            >
              Semaglutide model (11.6% by month 12)
            </text>

            <line
              x1={0}
              y1={42}
              x2={22}
              y2={42}
              stroke="#F26B5B"
              strokeWidth={3}
            />
            <circle cx={11} cy={42} r={3} fill="#F26B5B" />
            <text
              x={30}
              y={46}
              fontSize="12"
              fill="#1F2D33"
              fontFamily="sans-serif"
            >
              Tirzepatide model (14.0% by month 12)
            </text>
          </g>
        </svg>
      </div>
      <figcaption className="mt-3 text-left sm:text-justify text-xs sm:text-sm text-[#5B6B70] italic leading-6">
        Modeled projection based on the one year regain results from two trials.
        It shows the pace of regain, not month by month measurements.
      </figcaption>
    </figure>
  );
};

const SurmountMaintainChart = () => {
  const chartLeft = 64;
  const chartRight = 676;
  const chartTop = 44;
  const chartBottom = 294;
  const chartHeight = chartBottom - chartTop;
  const maxVal = 26;
  const yTicks = [0, 5, 10, 15, 20, 25];
  const slotWidth = (chartRight - chartLeft) / surmountMaintainBars.length;
  const barWidth = 116;

  const toY = (val: number) => chartBottom - (val / maxVal) * chartHeight;

  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-[#D6DDDF] bg-white p-4 sm:p-6 shadow-sm">
      <div className="w-full">
        <svg
          viewBox="0 0 700 332"
          role="img"
          aria-label="Title: Bar chart of weight reduction at week 112 for full dose, 5 mg, and placebo groups - Description: Bar chart of weight reduction at week 112 for full dose, 5 mg, and placebo groups"
          className="w-full h-auto"
        >
          <title>Weight kept off at week 112 in SURMOUNT MAINTAIN</title>
          <desc>
            Bar chart comparing weight reduction from starting weight at week
            112 in SURMOUNT MAINTAIN: Full dose 21.9%, Reduced to 5 mg 16.6%,
            and Switched to placebo 9.9%.
          </desc>

          {/* Chart Title */}
          <text
            x={chartLeft - 8}
            y={24}
            fontSize="16"
            fontWeight="700"
            fill="#0F2027"
            fontFamily="sans-serif"
          >
            Weight kept off at week 112 in SURMOUNT MAINTAIN
          </text>

          {/* Horizontal grid lines */}
          {yTicks.map((tick) => {
            const y = toY(tick);
            return (
              <g key={tick}>
                <line
                  x1={chartLeft}
                  y1={y}
                  x2={chartRight}
                  y2={y}
                  stroke={tick === 0 ? "#8BA0A6" : "#DCE5E7"}
                  strokeWidth={tick === 0 ? 1.2 : 1}
                  strokeDasharray={tick === 0 ? undefined : "2 2"}
                />
                <line
                  x1={chartLeft - 5}
                  y1={y}
                  x2={chartLeft}
                  y2={y}
                  stroke="#5B6B70"
                  strokeWidth={1}
                />
                <text
                  x={chartLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="12.5"
                  fill="#1F2D33"
                  fontFamily="sans-serif"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Y axis line */}
          <line
            x1={chartLeft}
            y1={chartTop - 4}
            x2={chartLeft}
            y2={chartBottom}
            stroke="#8BA0A6"
            strokeWidth={1.2}
          />

          {/* Y axis label */}
          <text
            x={20}
            y={(chartTop + chartBottom) / 2}
            textAnchor="middle"
            fontSize="13"
            fill="#1F2D33"
            fontFamily="sans-serif"
            transform={`rotate(-90 20 ${(chartTop + chartBottom) / 2})`}
          >
            Weight reduction from starting weight (%)
          </text>

          {/* Bars */}
          {surmountMaintainBars.map((bar, idx) => {
            const centerX = chartLeft + slotWidth * (idx + 0.5);
            const x = centerX - barWidth / 2;
            const y = toY(bar.value);
            const height = chartBottom - y;
            return (
              <g key={bar.label}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={height}
                  fill={bar.color}
                  rx={2}
                />
                <text
                  x={centerX}
                  y={y - 9}
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="700"
                  fill="#0F2027"
                  fontFamily="sans-serif"
                >
                  {bar.value.toFixed(1)}%
                </text>
                <line
                  x1={centerX}
                  y1={chartBottom}
                  x2={centerX}
                  y2={chartBottom + 5}
                  stroke="#5B6B70"
                  strokeWidth={1}
                />
                <text
                  x={centerX}
                  y={chartBottom + 22}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="500"
                  fill="#1F2D33"
                  fontFamily="sans-serif"
                >
                  {bar.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="mt-3 text-left sm:text-justify text-xs sm:text-sm text-[#5B6B70] italic leading-6">
        Weight reduction from starting weight at week 112, SURMOUNT MAINTAIN,
        The Lancet, 2026.
      </figcaption>
    </figure>
  );
};

export default function MedicalWeightLossForLongTermHealthAndWhyFollowUpCareMatters() {
  return (
    <article className="mt-8 bg-white text-[#1F2D33]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
      />

      {/* Header metadata section */}
      <section className="border-y border-[#D6DDDF] py-5 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B5563]">
          Medical Weight Loss Tampa | medicalweightlosstampa.com
        </p>
        <p className="mt-2 text-sm font-semibold text-[#5B6B70]">
          <Link href="/" className="hover:underline text-[#0B5563]">
            medicalweightlosstampa.com
          </Link>{" "}
          | Tampa, FL
        </p>
        <p className="mt-4 text-base font-semibold text-[#0B5563]">
          Explained by the Clinical Team at Medical Weight Loss Tampa
        </p>
        <p className="text-sm text-[#5B6B70]">
          Published: December 8, 2026 | Updated: December 8, 2026
        </p>
      </section>

      {/* Intro Callout Box (doc: #F6EFE4 bg + #F26B5B coral left border) */}
      <section className="mt-8 border-l-[6px] border-[#F26B5B] bg-[#F6EFE4] px-5 sm:px-7 py-5 rounded-r-xl shadow-sm">
        <p className="text-[17px] leading-8 text-[#1F2D33] text-left sm:text-justify">
          Follow-up care prevents weight regain. Many people put back much of
          the weight they lost within a year after stopping semaglutide or
          tirzepatide. Seeing your clinician regularly allows for dose
          adjustments, muscle protection, health tracking, and planning to keep
          your results.
        </p>
      </section>

      {/* Key Takeaways Section */}
      <section className="mt-10 border border-[#D6DDDF] bg-[#F6EFE4]/50 rounded-xl overflow-hidden shadow-sm">
        <h2 className="bg-[#0B5563] px-5 py-3 text-base font-bold uppercase tracking-[0.16em] text-white text-left sm:text-justify">
          Key Takeaways
        </h2>
        <ul className="space-y-3.5 px-4 sm:px-6 py-6 text-[17px] leading-8">
          {keyTakeaways.map((item, index) => (
            <li key={index} className="flex gap-3 text-left sm:text-justify">
              <span className="mt-3 h-2.5 w-2.5 shrink-0 rounded-full bg-[#F26B5B]" />
              <span className="text-[#1F2D33]">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Main Content Sections */}
      <div className="mt-12 space-y-12">
        {/* Section 1 */}
        <section className="border-t-2 border-[#0B5563] pt-6">
          <h2 className="text-2xl font-bold leading-snug text-[#0B5563] md:text-[28px] text-left sm:text-justify">
            Why Does Weight Come Back After You Stop Weight Loss Medication?
          </h2>
          <div className="mt-4 space-y-5 text-[17px] leading-8">
            <p className="text-left sm:text-justify">
              Your body defends its old weight. Hunger hormones and metabolism
              pull back toward the starting point once the medication is gone,
              so regain is biology and not a willpower problem.
            </p>
            <p className="text-left sm:text-justify">
              The trials show how strong that pull is. In the STEP 1 extension,
              people who stopped semaglutide regained about two-thirds of their
              lost weight within a year. In SURMOUNT 4, people who swapped
              tirzepatide for placebo regained 14.0% of their body weight over
              52 weeks. A follow-up analysis summarized by the{" "}
              <ExternalLink href="https://www.acc.org/Latest-in-Cardiology/Journal-Scans/2025/12/09/16/51/SURMOUNT-4">
                American College of Cardiology
              </ExternalLink>{" "}
              found that waist size and fasting insulin rose as the weight
              returned.
            </p>

            {/* Quote Box (doc: #DCEEEE bg + #0B5563 left border) */}
            <div className="mt-8 border-l-[6px] border-[#0B5563] bg-[#DCEEEE] px-5 sm:px-7 py-5 rounded-r-xl shadow-sm">
              <blockquote className="text-[17px] sm:text-[18px] leading-8 text-[#1F2D33] italic font-medium text-left sm:text-justify">
                The authors point to a &ldquo;common misconception that patients
                can stop antiobesity medications when they reach their goal
                weight.&rdquo;
              </blockquote>
              <p className="mt-3 text-sm font-bold text-[#0B5563] text-left sm:text-justify">
                Elizabeth Oczypok, MD, PhD, and colleagues, American College of
                Cardiology journal scan
              </p>
            </div>

            <p className="text-left sm:text-justify">
              An October 2026{" "}
              <ExternalLink href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC13707256/">
                systematic review
              </ExternalLink>{" "}
              reached the same conclusion. Regain is common after stopping, and
              how much comes back depends on the drug, the study, and the
              treatment that follows.
            </p>

            {/* 4-Card Alternating Stat Grid (doc: #0B5563 / #F26B5B alternating) */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {keyStats.map((stat, idx) => (
                <div
                  key={idx}
                  className={`${stat.bgClass} p-5 rounded-xl text-white shadow-sm flex flex-col justify-between`}
                >
                  <div className="text-3xl font-extrabold text-white">
                    {stat.value}
                  </div>
                  <p className="mt-2.5 text-sm text-white/95 font-medium leading-relaxed text-left sm:text-justify">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2 */}
        <section className="border-t-2 border-[#0B5563] pt-6">
          <h2 className="text-2xl font-bold leading-snug text-[#0B5563] md:text-[28px] text-left sm:text-justify">
            How Many People Stop Weight Loss Medication Early?
          </h2>
          <div className="mt-4 space-y-5 text-[17px] leading-8">
            <p className="text-left sm:text-justify">
              More than half. In a study of 125,474 US adults,{" "}
              <ExternalLink href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11786232">
                64.8% of those without type 2 diabetes stopped GLP-1 medication
              </ExternalLink>
              <strong className="text-[#1F2D33]"> within a year</strong>,
              compared with 46.5% of those with diabetes. Cost, insurance
              coverage, and side effects were among the factors associated with
              discontinuation. While regular follow-up cannot remove every
              barrier, it can help address some of them. A clinician can review
              side effects, adjust the treatment plan when appropriate, and
              discuss alternatives if cost or coverage becomes a concern.
            </p>
            <p className="text-left sm:text-justify">
              Florida adds its own twists. About{" "}
              <ExternalLink href="https://www.wusf.org/health-news-florida/2025-10-17/obesity-remains-high-in-us-but-more-states-are-showing-progress-a-report-finds">
                29.6% of adults here had obesity in 2024
              </ExternalLink>
              , according to Trust for America&apos;s Health. Hurricane season
              disrupts pharmacy trips, snowbird travel stretches the gaps
              between visits, and summer heat cuts into walks. Those are the
              weeks when a standing appointment matters most.
            </p>

            {/* Line Chart */}
            <ModeledWeightRegainChart />
          </div>
        </section>

        {/* Section 3 */}
        <section className="border-t-2 border-[#0B5563] pt-6">
          <h2 className="text-2xl font-bold leading-snug text-[#0B5563] md:text-[28px] text-left sm:text-justify">
            What Does Follow-Up Care Include in a Medical Weight Loss Program?
          </h2>
          <div className="mt-4 space-y-5 text-[17px] leading-8">
            <p className="text-left sm:text-justify">
              A good program checks more than your weight. Each visit covers
              side effects, protein intake, strength, blood pressure, blood
              sugar, and your full medication list. A scale cannot tell you how
              much of the loss was muscle, and weight lost on these medications
              is not all fat.
            </p>
            <p className="text-left sm:text-justify">
              Here is a practical example. If you take a blood pressure pill and
              lose forty pounds, your pressure may drop too. Without a visit,
              you keep taking a dose your body no longer needs and may feel
              dizzy. A clinician can fix that in minutes. Many programs see
              patients every few weeks at the start and space visits out once
              things settle.
            </p>
            <p className="text-left sm:text-justify">
              Plateaus are normal after the first several months and often mean
              your body is adapting. Dose changes, sleep, and eating patterns
              all give you options. A typical schedule looks like this.
            </p>

            {/* Follow-Up Care Stages Table */}
            <div className="mt-6 overflow-x-auto border border-[#D6DDDF] rounded-xl shadow-sm">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-[#0B5563] text-white text-sm sm:text-base font-bold">
                    <th className="p-3.5 sm:p-4 border-r border-[#D6DDDF]/30 w-[16%]">
                      Stage
                    </th>
                    <th className="p-3.5 sm:p-4 border-r border-[#D6DDDF]/30 w-[19%]">
                      Rough window
                    </th>
                    <th className="p-3.5 sm:p-4 border-r border-[#D6DDDF]/30 w-[34%]">
                      What the visit should cover
                    </th>
                    <th className="p-3.5 sm:p-4 w-[31%]">
                      Why it earns its place
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {followUpScheduleRows.map((row, idx) => (
                    <tr
                      key={row.stage}
                      className={
                        idx % 2 === 0
                          ? "bg-[#F6EFE4] hover:bg-[#EFE6D8] transition-colors"
                          : "bg-white hover:bg-[#F8FAFA] transition-colors"
                      }
                    >
                      <td className="p-3.5 sm:p-4 border-t border-r border-[#D6DDDF] font-bold text-[#1F2D33] text-sm sm:text-base align-top text-left sm:text-justify">
                        {row.stage}
                      </td>
                      <td className="p-3.5 sm:p-4 border-t border-r border-[#D6DDDF] text-[#1F2D33] text-sm sm:text-base align-top text-left sm:text-justify">
                        {row.window}
                      </td>
                      <td className="p-3.5 sm:p-4 border-t border-r border-[#D6DDDF] text-[#1F2D33] text-sm sm:text-base align-top text-left sm:text-justify">
                        {row.covers}
                      </td>
                      <td className="p-3.5 sm:p-4 border-t border-[#D6DDDF] text-[#1F2D33] text-sm sm:text-base align-top text-left sm:text-justify">
                        {row.why}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs sm:text-sm italic text-[#5B6B70] leading-6 text-left sm:text-justify">
              A general framework, not a prescription. Your own schedule belongs
              to your clinician.
            </p>

            {/* In-Article Clinical Care Graphic */}
            <figure className="my-8 overflow-hidden rounded-2xl border border-[#D6DDDF] bg-white p-3 sm:p-4 shadow-sm">
              <div className="relative aspect-[1024/559] w-full overflow-hidden rounded-xl">
                <Image
                  fill
                  src="/images/static-blogs/medical-weight-loss-tampa-comprehensive-care-beyond-the-scale.webp"
                  alt="Medical Weight Loss Tampa clinician reviewing comprehensive weight loss progress on a tablet with a patient, highlighting precision muscle mass tracking, medication dose management, and personalized long-term health strategies."
                  title="Medical Weight Loss Tampa: Comprehensive Care Beyond the Scale"
                  sizes="(min-width: 1024px) 800px, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </figure>
          </div>
        </section>

        {/* Section 4 */}
        <section className="border-t-2 border-[#0B5563] pt-6">
          <h2 className="text-2xl font-bold leading-snug text-[#0B5563] md:text-[28px] text-left sm:text-justify">
            Can You Stop Weight Loss Medication Without Gaining the Weight
            Back?
          </h2>
          <div className="mt-4 space-y-5 text-[17px] leading-8">
            <p className="text-left sm:text-justify">
              Sometimes, but stopping outright is the riskiest route. The 2026{" "}
              <ExternalLink href="https://www.acc.org/Latest-in-Cardiology/Journal-Scans/2026/05/18/18/10/SURMOUNT-MAINTAIN">
                SURMOUNT MAINTAIN trial
              </ExternalLink>{" "}
              tested it directly. After 60 weeks of tirzepatide, 378 adults were
              assigned to keep the full dose, drop to 5 mg, or switch to placebo
              for 52 more weeks. At week 112, they were 21.9, 16.6, and 9.9%
              below their starting weight.
            </p>

            {/* SURMOUNT MAINTAIN Bar Chart */}
            <SurmountMaintainChart />

            <p className="text-left sm:text-justify">
              Rescue treatment was offered to anyone who regained more than half
              of their loss. It ended up going to 67% of the placebo group, 25%
              of the 5 mg group, and 8% of the full dose group. So your results
              may differ.
            </p>

            <div className="pt-2">
              <h3 className="text-lg sm:text-xl font-bold text-[#0B5563] text-left sm:text-justify">
                A few habits help whatever you decide
              </h3>
              <ul className="mt-4 space-y-3 pl-1">
                {maintenanceHabits.map((habit, idx) => (
                  <li
                    key={idx}
                    className="flex gap-3 text-left sm:text-justify text-[#1F2D33]"
                  >
                    <span className="mt-3 h-2.5 w-2.5 shrink-0 rounded-full bg-[#F26B5B]" />
                    <span>{habit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 5 */}
        <section className="border-t-2 border-[#0B5563] pt-6">
          <h2 className="text-2xl font-bold leading-snug text-[#0B5563] md:text-[28px] text-left sm:text-justify">
            How Do You Choose a Medical Weight Loss Clinic in Tampa?
          </h2>
          <div className="mt-4 space-y-5 text-[17px] leading-8">
            <p className="text-left sm:text-justify">
              Look for 4 things. A physician in charge, a visit schedule that
              continues past the first month, nutrition counseling and a written
              maintenance plan for when you reach your goal weight.
            </p>
            <p className="text-left sm:text-justify">
              The quality of care you receive between appointments matters just
              as much. Before committing to a program, look for four things:
            </p>

            <ul className="space-y-4 pl-1">
              {clinicSelectionPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 text-left sm:text-justify text-[#1F2D33]"
                >
                  <span className="mt-3 h-2.5 w-2.5 shrink-0 rounded-full bg-[#0B5563]" />
                  <span>
                    <strong className="text-[#0B5563]">{point.lead}</strong>{" "}
                    {point.body}
                  </span>
                </li>
              ))}
            </ul>

            <p className="text-left sm:text-justify">
              <InternalLink href="/medical-weight-loss">
                Medical Weight Loss Tampa
              </InternalLink>{" "}
              checks these boxes. Medical Director{" "}
              <InternalLink href="/team">Dr. Emily Devol Webster</InternalLink>{" "}
              trained at Ohio University Heritage College of Osteopathic
              Medicine and completed residency at Rowan University. She has been
              named a Tampa Top Doc in Cosmetic Surgery 4 years in a row. The{" "}
              <InternalLink href="/our-services">
                medically guided programs
              </InternalLink>{" "}
              pair semaglutide and tirzepatide with nutritional counseling and
              personalized support, and the clinic&apos;s{" "}
              <InternalLink href="/our-purpose">purpose</InternalLink> is
              lasting health, not a fast number.
            </p>
            <p className="text-left sm:text-justify">
              For muscle tone and skin after weight loss, the clinic also offers
              Evolve Tone and Evolve Tite, which are designed to support tone
              and tighter-looking skin without surgery.
            </p>

            {/* CTA Banner (doc: #0B5563 bg + #F26B5B top border + white button w/ #F26B5B text) */}
            <div className="mt-10 border-t-[6px] border-[#F26B5B] bg-[#0B5563] px-6 sm:px-8 py-8 text-white rounded-b-2xl shadow-md">
              <h2 className="text-xl sm:text-2xl font-bold text-white text-left sm:text-justify">
                Ready to keep your results for good?
              </h2>
              <p className="mt-3 text-base sm:text-[17px] leading-8 text-white/95 text-left sm:text-justify">
                Meet the Tampa team that builds maintenance into every plan.
              </p>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-block bg-white text-[#F26B5B] px-7 py-3 rounded-full font-bold transition-all duration-300 hover:bg-[#F6EFE4] shadow-md hover:shadow-lg no-underline text-base"
                >
                  Book your visit today &rarr;
                </Link>
              </div>
              <p className="mt-5 text-sm leading-7 text-[#CFE3E4] text-left sm:text-justify">
                Call{" "}
                <a
                  href="tel:8132697546"
                  className="font-bold text-white underline decoration-[#F26B5B]/80 underline-offset-4 hover:text-[#F26B5B] transition-colors"
                >
                  813.269.7546
                </a>{" "}
                or visit 5111 Ehrlich Rd. Ste 128, Tampa, FL 33624. Offer valid
                for new patients only. Restrictions may apply.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="border-t-2 border-[#0B5563] pt-6">
          <h2 className="text-2xl font-bold leading-snug text-[#0B5563] md:text-[28px] mb-6 text-left sm:text-justify">
            FAQ
          </h2>
          <div className="space-y-5">
            <div className="border border-[#D6DDDF] bg-[#DCEEEE]/45 p-5 sm:p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-bold text-[#0B5563] text-left sm:text-justify">
                What are common side effects of semaglutide and tirzepatide?
              </h3>
              <p className="mt-2 text-[17px] leading-8 text-[#1F2D33] text-left sm:text-justify">
                Nausea, vomiting, diarrhea, and constipation are the most
                common, and they often show up when the dose goes up. Tell your
                clinician about symptoms that are severe, since a dose
                adjustment often helps.
              </p>
            </div>

            <div className="border border-[#D6DDDF] bg-[#DCEEEE]/45 p-5 sm:p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-bold text-[#0B5563] text-left sm:text-justify">
                What should I do if I miss a dose while traveling?
              </h3>
              <p className="mt-2 text-[17px] leading-8 text-[#1F2D33] text-left sm:text-justify">
                Contact your clinic for instructions, since the right move
                depends on the medication and how long ago the dose was due.
                After a longer gap, your prescriber may restart you at a lower
                dose.
              </p>
            </div>

            <div className="border border-[#D6DDDF] bg-[#DCEEEE]/45 p-5 sm:p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-bold text-[#0B5563] text-left sm:text-justify">
                Can I restart weight loss medication if the weight comes back?
              </h3>
              <p className="mt-2 text-[17px] leading-8 text-[#1F2D33] text-left sm:text-justify">
                Yes, many people do. In the large US study cited above, about 36
                to 47% restarted within a year of stopping. Your prescriber
                decides whether the same dose still fits.
              </p>
            </div>

            <div className="border border-[#D6DDDF] bg-[#DCEEEE]/45 p-5 sm:p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-bold text-[#0B5563] text-left sm:text-justify">
                How much does medical weight loss cost in Tampa?
              </h3>
              <p className="mt-2 text-[17px] leading-8 text-[#1F2D33] text-left sm:text-justify">
                Cost varies based on the medication and dose. The{" "}
                <InternalLink href="/the-wellness-journal/how-to-prepare-for-your-medical-weight-loss-appointment-in-tampa">
                  visit schedule
                </InternalLink>{" "}
                and insurance coverage can also be different depending on your
                plan.
              </p>
            </div>
          </div>
        </section>

        {/* Medical Disclaimer */}
        <section className="mt-10 border-l-4 border-[#0B5563] bg-[#F6EFE4]/70 p-4 rounded-r-lg">
          <p className="text-sm text-[#1F2D33] leading-6 italic text-left sm:text-justify">
            <strong className="font-bold">Disclaimer:</strong> This article is
            educational and does not replace individualized medical advice.
            Contact Medical Weight Loss Tampa before starting, changing, or
            stopping any medication.
          </p>
        </section>
      </div>
    </article>
  );
}
