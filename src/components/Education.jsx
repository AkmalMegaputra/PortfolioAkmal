export default function Education() {
  const educationData = [
    {
      institution: 'Universitas Padjadjaran',
      degree: 'Bachelor of Computer Science',
      period: '2021 — 2025',
      points: [
        'Graduated with a GPA of 3.51/4.00.',
        'Relevant coursework: Software Engineering, Database Systems, Web Development, Algorithms.',
      ]
    }
  ];

  return (
    <section id="education">
      <p className="section-label mb-8">Education</p>

      {/* Education */}
      <div className="space-y-8">
        {educationData.map((edu, idx) => (
          <div key={idx} className="flex flex-col sm:flex-row gap-2 sm:gap-6 group">
            <div className="w-full sm:w-[130px] shrink-0 pt-1">
              <span className="text-xs font-semibold tracking-widest text-[#0F172A]/40 uppercase">{edu.period}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-[#0F172A] leading-snug group-hover:text-[#0284C7] transition-colors">{edu.degree}</h3>
              <p className="text-sm text-[#0F172A] font-semibold mb-2.5 mt-1">{edu.institution}</p>
              <ul className="space-y-1.5">
                {edu.points.map((point, i) => (
                  <li key={i} className="flex gap-2.5 text-[0.85rem] text-[#0F172A]/70 leading-relaxed">
                    <span className="text-[#0284C7] mt-1.5 opacity-60 shrink-0 text-[10px]">♦</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
