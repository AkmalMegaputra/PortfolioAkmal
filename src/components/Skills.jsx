export default function Skills() {
  const categories = [
    {
      title: 'QA & Testing',
      items: [
        'Functional Testing', 
        'Regression Testing', 
        'UAT & Beta Testing', 
        'Test Case & Scenario Design', 
        'API Testing', 
        'Agile / SDLC / STLC',
        'JIRA',
        'Postman',
        'AS400'
      ]
    },
    {
      title: 'Development',
      items: [
        'JavaScript', 
        'Python', 
        'PHP', 
        'React.js', 
        'Node.js', 
        'Express.js', 
        'MongoDB', 
        'HTML, CSS, Tailwind', 
        'SQL & Database Design', 
        'Git', 
        'Azure DevOps'
      ]
    }
  ];

  return (
    <section id="skills">
      <p className="section-label mb-8">Core Skills</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
        {categories.map((cat, idx) => (
          <div key={idx}>
            <h3 className="text-[0.95rem] font-semibold text-[#0F172A] mb-4">{cat.title}</h3>
            
            {/* Pill / Tag Layout */}
            <div className="flex flex-wrap gap-2">
              {cat.items.map((item, i) => (
                <span 
                  key={i} 
                  className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-[#0F172A]/10 bg-transparent text-[0.75rem] font-medium text-[#0F172A]/70 tracking-wide hover:border-[#0F172A]/30 hover:text-[#0F172A] transition-colors cursor-default"
                >
                  {item}
                </span>
              ))}
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
