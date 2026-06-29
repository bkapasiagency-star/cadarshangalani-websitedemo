import { ArrowRight, ShieldCheck, Users, Award, CalendarDays, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

export default function HeroSection() {
  const stats = [
    {
      icon: <CalendarDays className="w-5 h-5 text-orange-500" />,
      value: "2011",
      label: "Practicing Since",
      subtitle: "15+ Years Trust"
    },
    {
      icon: <Users className="w-5 h-5 text-blue-600" />,
      value: "1000+",
      label: "Clients Catered",
      subtitle: "SMEs & Corporates"
    },
    {
      icon: <Award className="w-5 h-5 text-emerald-500" />,
      value: "100%",
      label: "Client Satisfaction",
      subtitle: "Consistent Quality"
    }
  ];

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-slate-50"
    >
      {/* Soft color ambient backdrops - custom unique look */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Bento Card 1: Main Text Column (Left Side) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm flex flex-col justify-between space-y-8">
            <div className="flex flex-col space-y-6">
              {/* Tagline / Sub-badge */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100/80 px-4 py-1.5 rounded-full w-fit shadow-xs"
              >
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-xs font-bold text-blue-900 tracking-wider uppercase font-display">
                  Chartered Accountant & Business Advisor
                </span>
              </motion.div>

              {/* Main Title with dual-tone orange and blue theme */}
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold text-slate-900 tracking-tight leading-none"
              >
                Precision Accounting. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 via-blue-800 to-amber-600">
                  Strategic Taxation.
                </span> <br />
                Absolute Integrity.
              </motion.h1>

              {/* Brief Introduction */}
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base text-slate-600 max-w-2xl leading-relaxed"
              >
                Empowering Surat&apos;s leading textile merchants, diamond traders, startups, and corporate firms with cutting-edge financial modeling, seamless GST/Income Tax compliance, and wealth advisory since 2011.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                id="hero_primary_cta"
                onClick={() => handleScrollTo("contact")}
                className="group flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-semibold shadow-lg shadow-blue-900/10 hover:shadow-xl hover:shadow-blue-900/25 transition-all duration-200 cursor-pointer active:scale-98"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <button
                id="hero_secondary_cta"
                onClick={() => handleScrollTo("services")}
                className="flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 font-semibold border border-slate-250 transition-all duration-200 cursor-pointer active:scale-98"
              >
                <span>Explore Services</span>
              </button>
            </motion.div>
          </div>

          {/* Bento Card 2: Portrait Column (Right Side) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-blue-900 to-blue-800 rounded-3xl p-6 text-white flex flex-col justify-between relative overflow-hidden min-h-[420px] shadow-md border border-blue-950">
            
            {/* Background pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

            <div className="relative z-10 flex justify-between items-start">
              <div>
                <span className="bg-blue-700/50 text-[10px] py-1 px-3 rounded-full uppercase tracking-widest font-bold">
                  Professional Profile
                </span>
                <h2 className="text-xl font-bold mt-3 leading-tight tracking-tight">CA Darshan Galani</h2>
                <p className="text-[10px] uppercase text-amber-400 tracking-wider font-semibold">B.Com., CA (Practicing CA)</p>
              </div>
              <div className="bg-amber-400/20 text-amber-300 border border-amber-400/30 px-3 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase">
                Since 2011
              </div>
            </div>

            {/* Photo with beautiful mask */}
            <div className="relative z-10 my-4 flex-grow flex items-center justify-center">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-white/10 shadow-xl">
                <img
                  src="/darshan.jpg"
                  alt="CA Darshan Galani - Chartered Accountant"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-all duration-500 ease-in-out"
                />
              </div>

              {/* Verified compliance badge */}
              <div className="absolute -bottom-2 bg-blue-950/90 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md border border-blue-800/40 text-white flex items-center space-x-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400/20" />
                <span className="text-[10px] font-bold tracking-wider uppercase font-display text-emerald-400">
                  100% Tax Compliant
                </span>
              </div>
            </div>

            <div className="relative z-10 pt-4 border-t border-blue-700/50 flex items-center justify-between text-xs text-blue-100/90">
              <p className="italic">Expert Financial Guidance</p>
              <p className="font-semibold text-amber-400 uppercase tracking-widest text-[10px]">Surat, Gujarat</p>
            </div>
          </div>

        </div>

        {/* Bento Card Row 2: Separate Stats Cards Below */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
          {stats.map((stat, idx) => {
            const colors = [
              "bg-white border-slate-200 text-slate-900",
              "bg-amber-50/50 border-amber-200/50 text-slate-900",
              "bg-emerald-50/50 border-emerald-200/50 text-slate-900"
            ];
            const iconColors = [
              "text-blue-950 bg-blue-100/60",
              "text-amber-700 bg-amber-100/60",
              "text-emerald-700 bg-emerald-100/60"
            ];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                className={`flex items-center justify-between p-6 rounded-3xl border shadow-xs hover:shadow-md transition-all duration-300 ${colors[idx]}`}
              >
                <div className="flex flex-col space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">{stat.label}</span>
                  <span className="text-3xl font-extrabold font-display leading-none">{stat.value}</span>
                  <span className="text-xs text-slate-500 font-medium">{stat.subtitle}</span>
                </div>
                <div className={`p-3 rounded-2xl shrink-0 ${iconColors[idx]}`}>
                  {stat.icon}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
