export default function Experience() {
  const experiences = [
    {
      company: 'PT Bank Mandiri',
      location: 'Jakarta',
      role: 'Software QA Tester',
      period: 'Mar 2026 — Present',
      points: [
        'Performed end-to-end functional & business workflow testing for the NBDS (New Branch Delivery System) across tablet- and web-based platforms.',
        'Executed UAT, regression, beta, BVT, TVT, and production validation for Closing Epic modules (savings, giro, deposit, heir account closure).',
        'Tracked and managed defects using JIRA in collaboration with developers and stakeholders under Agile SDLC.',
      ]
    },
    {
      company: 'PT Bukit Makmur Mandiri Utama',
      location: 'Jakarta',
      role: 'Technology Solution HR Analyst — Internship',
      period: 'Feb 2024 — Jun 2024',
      points: [
        'Translated business requirements into structured test scenarios and test scripts for a web-based HR system.',
        'Executed UAT sessions and root cause investigations by analyzing system behavior and API responses.',
        'Prepared testing documentation and defect reports to support overall QA process prior to SIT.',
      ]
    },
  ];

  return (
    <section id="experience">
      <p className="section-label">Experience</p>

      <div className="space-y-10">
        {experiences.map((exp, idx) => (
          <div key={idx}>
            <div className="flex items-baseline justify-between gap-4 mb-0.5">
              <h3 className="text-base font-semibold text-[#0F172A]">
                {exp.company}
                <span className="font-normal text-[#0F172A]/40 text-sm"> · {exp.location}</span>
              </h3>
              <span className="text-xs text-[#0F172A]/40 whitespace-nowrap shrink-0">{exp.period}</span>
            </div>
            <p className="text-sm text-[#0F172A] font-semibold mb-3">{exp.role}</p>
            <ul className="space-y-2">
              {exp.points.map((point, i) => (
                <li key={i} className="flex gap-2.5 text-[0.85rem] text-[#0F172A]/70 leading-relaxed">
                  <span className="mt-[7px] w-1 h-1 rounded-full bg-[#0284C7]/40 shrink-0"></span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
