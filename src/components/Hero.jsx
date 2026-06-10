import { FiArrowUpRight } from 'react-icons/fi';

export default function Hero() {
  return (
    <section className="w-full h-full min-h-[50vh] lg:min-h-screen flex flex-col items-center justify-between px-6 py-12 lg:py-16 text-white overflow-hidden">

      {/* Nama (dibuat tidak bisa turun baris, ukuran disesuaikan agar muat) */}
      <div className="w-full flex justify-center mt-2 lg:mt-4">
        <h1 className="text-3xl sm:text-4xl lg:text-[2.7rem] xl:text-[3.2rem] font-semibold tracking-tight text-center leading-none whitespace-nowrap">
          Akmal Azzary Megaputra
        </h1>
      </div>

      {/* Foto (Diberi bingkai/edge dan sudut membulat) */}
      <div className="w-[220px] sm:w-[260px] lg:w-[300px] xl:w-[340px] aspect-square shrink-0 overflow-hidden my-6 shadow-2xl rounded-3xl border border-white/20 ring-4 ring-white/5">
        <img
          src="/profilepic.jpeg"
          alt="Akmal Azzary Megaputra"
          className="w-full h-full object-cover object-[center_65%] scale-[1.35] transition-transform duration-500 hover:scale-[1.4]"
        />
      </div>

      {/* Jabatan & CV Button */}
      <div className="w-full flex flex-col items-center gap-3 mb-2 lg:mb-4 mt-2">
        <p className="text-base sm:text-lg lg:text-[1.35rem] xl:text-[1.6rem] font-light text-white text-center tracking-wide whitespace-nowrap">
          Software QA Tester <span className="text-white/40 mx-2">|</span> Tech Enthusiast
        </p>
        <a 
          href="/CV_Akmal%20Azzary%20Megaputra.pdf"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/20 bg-white/5 text-white text-sm font-semibold tracking-wide hover:bg-white hover:text-[#0F172A] transition-all duration-300 backdrop-blur-sm"
        >
          View Full Resume <FiArrowUpRight size={16} />
        </a>
      </div>

    </section>
  );
}
