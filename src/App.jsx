import { motion } from "framer-motion";
import ForexLogo from "../Assets/Forex Logo.png";
import Plasma from "./components/Plasma";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden flex flex-col">
      {/* Animated Plasma Background */}
      <div className="fixed inset-0 w-full h-full z-0">
        <Plasma
          color="#5227FF"
          speed={0.8}
          direction="forward"
          scale={1}
          opacity={0.3}
          mouseInteractive={true}
        />
      </div>

      {/* Top Navigation */}
      <motion.nav
        className="px-10 md:px-15 py-10 md:py-10 flex justify-center items-center relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <img
          src={ForexLogo}
          alt="Forex Business Centre Logo"
          className="h-16 md:h-20 w-auto drop-shadow-[0_0_40px_rgba(255,255,255,0.25)]"
          style={{
            filter: "brightness(0) invert(1)",
          }}
        />
      </motion.nav>

      <div>
        <span className="block text-lg md:text-xl lg:text-2xl font-semibold mb-4 text-center text-white tracking-wide">
          From Setup to Success
        </span>
      </div>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-10 md:px-15 relative z-10">
        <motion.div
          className="flex flex-col md:flex-row items-start justify-between w-full max-w-[1300px] gap-8 md:gap-12"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.3,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          {/* Big Title - Left Side */}
          <h1 className="font-heading justify-center items-center text-4xl md:text-5xl lg:text-[3vw] font-extrabold leading-[0.9] uppercase flex-[2] text-white text-center  w-full md:w-auto">
            Under Construction
          </h1>

          {/* Side Text - Right Side */}
          {/* <p className="font-body text-base md:text-lg lg:text-[1.15rem] text-white/70 font-normal leading-[1.8] flex-1 text-center md:text-right md:pt-8 w-full md:w-auto">
            There's a spark that happens when ambition meets liquidity, and that spark
            is where Forex Business Centre comes alive. Based in the UAE but
            designed for global thinkers, we are more than just a business centre. We
            provide a hub where forex companies, trading teams, financial startups,
            and entrepreneurs come together.
          </p> */}
        </motion.div>
      </main>

      {/* Footer Contact Section */}
      <footer className="py-12 md:py-12 px-5 relative z-10 bg-gradient-to-t from-slate-950/50 to-transparent">
        <motion.h2
          className="text-center mb-10 font-body font-medium text-base md:text-lg tracking-wide text-white/70"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          Get in touch while you wait
        </motion.h2>

        <motion.div
          className="flex justify-center gap-12 md:gap-16 lg:gap-20 flex-wrap"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          {/* Location */}
          <div className="flex flex-col items-center text-center group cursor-pointer transition-all duration-400 hover:-translate-y-2 opacity-80 hover:opacity-100">
            <div className="w-14 h-14 border border-white/15 rounded-full flex justify-center items-center mb-4 transition-all duration-400 group-hover:border-white/50 group-hover:shadow-lg text-white">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 11a3 3 0 100-6 3 3 0 000 6z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                />
              </svg>
            </div>
            <span className="font-body text-[11px] font-bold uppercase tracking-[2px] mb-2 text-white/80">
              Location
            </span>
            <span className="font-body text-[13px] font-medium text-white/60 group-hover:text-white/80 transition-colors">
              Dubai, United Arab Emirates
            </span>
          </div>

          {/* Email */}
          <div className="flex flex-col items-center text-center group cursor-pointer transition-all duration-400 hover:-translate-y-2 opacity-80 hover:opacity-100">
            <div className="w-14 h-14 border border-white/15 rounded-full flex justify-center items-center mb-4 transition-all duration-400 group-hover:border-white/50 group-hover:shadow-lg text-white">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <span className="font-body text-[11px] font-bold uppercase tracking-[2px] mb-2 text-white/80">
              Email
            </span>
            <a
              href="mailto:info@forexbc.com"
              className="font-body text-[13px] font-medium text-white/60 group-hover:text-white/80 transition-colors no-underline"
            >
              info@forexbc.com
            </a>
          </div>

          {/* Phone */}
          <div className="flex flex-col items-center text-center group cursor-pointer transition-all duration-400 hover:-translate-y-2 opacity-80 hover:opacity-100">
            <div className="w-14 h-14 border border-white/15 rounded-full flex justify-center items-center mb-4 transition-all duration-400 group-hover:border-white/50 group-hover:shadow-lg text-white">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <span className="font-body text-[11px] font-bold uppercase tracking-[2px] mb-2 text-white/80">
              Phone
            </span>
            <a
              href="tel:+971000000000"
              className="font-body text-[13px] font-medium text-white/60 group-hover:text-white/80 transition-colors no-underline"
            >
              +971 50 000 0000
            </a>
          </div>
        </motion.div>
        <div className="text-center text-white/70 mt-8">
          <p>Copyright © 2025 Forex Business Centre. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
