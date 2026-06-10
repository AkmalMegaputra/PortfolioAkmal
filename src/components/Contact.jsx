import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import { useState } from 'react';

export default function Contact() {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);

    // KUNCI WEB3FORMS (Nanti diganti dengan key Anda)
    formData.append("access_key", "1940f2e0-a948-4b5b-b7f9-6ac7c9d91ab3");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Message sent successfully!");
      event.target.reset();
      setTimeout(() => setResult(""), 5000); // Hapus pesan sukses setelah 5 detik
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <section id="contact">
      <p className="section-label">Contact</p>

      <h2 className="text-2xl font-semibold text-[#0F172A] leading-snug mb-3">
        Let's work together.
      </h2>
      <p className="text-[0.9rem] text-[#0F172A]/70 leading-relaxed mb-10 max-w-sm">
        I am currently open to new opportunities in QA, software development, or roles that bridge both worlds. Feel free to reach out to discuss how we can collaborate, or simply connect to share ideas.
      </p>

      {/* Quick contact info */}
      <div className="flex flex-col gap-3 mb-10">
        <a href="mailto:amegaputra@gmail.com" className="flex items-center gap-3 text-sm text-[#0F172A]/70 hover:text-[#0284C7] transition-colors group">
          <FiMail size={15} className="text-[#0284C7]/60 group-hover:text-[#0284C7]" />
          amegaputra@gmail.com
        </a>
        <a href="tel:+6287785705093" className="flex items-center gap-3 text-sm text-[#0F172A]/70 hover:text-[#0284C7] transition-colors group">
          <FiPhone size={15} className="text-[#0284C7]/60 group-hover:text-[#0284C7]" />
          +62 877 8570 5093
        </a>
        <a href="https://www.linkedin.com/in/akmalmegaputra/" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-[#0F172A]/70 hover:text-[#0284C7] transition-colors group">
          <FiLinkedin size={15} className="text-[#0284C7]/60 group-hover:text-[#0284C7]" />
          linkedin.com/in/akmalmegaputra
        </a>
      </div>

      <form className="space-y-6" onSubmit={onSubmit}>
        <div className="grid grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-[0.7rem] font-semibold uppercase tracking-wider text-[#0F172A]/45">Name</label>
            <input
              type="text"
              name="name"
              required
              className="bg-transparent border-b border-[#0F172A]/15 py-2 text-[0.9rem] text-[#0F172A] placeholder:text-[#0F172A]/30 focus:outline-none focus:border-[#0284C7] transition-colors"
              placeholder="Your name"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[0.7rem] font-semibold uppercase tracking-wider text-[#0F172A]/45">Email</label>
            <input
              type="email"
              name="email"
              required
              className="bg-transparent border-b border-[#0F172A]/15 py-2 text-[0.9rem] text-[#0F172A] placeholder:text-[#0F172A]/30 focus:outline-none focus:border-[#0284C7] transition-colors"
              placeholder="your@email.com"
            />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[0.7rem] font-semibold uppercase tracking-wider text-[#0F172A]/45">Message</label>
          <textarea
            name="message"
            required
            rows="4"
            className="bg-transparent border-b border-[#0F172A]/15 py-2 text-[0.9rem] text-[#0F172A] placeholder:text-[#0F172A]/30 focus:outline-none focus:border-[#0284C7] transition-colors resize-none"
            placeholder="Tell me about the opportunity..."
          ></textarea>
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#0284C7] px-5 py-2.5 rounded-md hover:bg-[#0F172A] transition-colors disabled:opacity-70 disabled:cursor-not-allowed min-w-[160px]"
          disabled={result === "Sending..."}
        >
          {result ? result : <>Send Message <FiArrowUpRight size={16} /></>}
        </button>
      </form>

      {/* Footer */}
      <div className="mt-20 pt-8 border-t border-[#0F172A]/10 flex items-center justify-between">
        <div className="flex items-center gap-5 text-[#0F172A]/40">
          <a href="https://github.com/AkmalMegaputra" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-[#0284C7] transition-colors"><FiGithub size={18} /></a>
          <a href="https://www.linkedin.com/in/akmalmegaputra/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-[#0284C7] transition-colors"><FiLinkedin size={18} /></a>
          <a href="mailto:amegaputra@gmail.com" aria-label="Email" className="hover:text-[#0284C7] transition-colors"><FiMail size={18} /></a>
        </div>
        <span className="text-[0.75rem] text-[#0F172A]/40">
          © {new Date().getFullYear()} Akmal Azzary Megaputra
        </span>
      </div>
    </section>
  );
}
