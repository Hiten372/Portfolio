import TechnologyRows from "../components/TechnologyRows";
import {
  ServiceCards,
  ProjectCards,
  ProcessCards,
} from "../components/PortfolioCards";
import Head from "next/head";
import { useEffect } from "react";
import Sculpture from "../components/Sculpture";
import {
  setupPortfolio,
  openMenu,
  closeMenu,
  toggleTheme,
  copyToClipboard,
  scrollToTop,
} from "../components/portfolio";
export default function Home({ projects, technologies }) {
  useEffect(setupPortfolio, []);
  useEffect(() => {
    if (!window.BroadcastChannel) return;
    const channel = new BroadcastChannel("portfolio-published");
    channel.onmessage = () => window.location.reload();
    return () => channel.close();
  }, []);
  return (
    <>
      <Head>
        <title>Hiten Prasad — Full-Stack Developer | Portfolio</title>
        <meta
          name="description"
          content="Portfolio of Hiten Prasad, a Full-Stack Developer specializing in React, Node.js, Express, MongoDB, and modern responsive web applications."
        />
        <meta
          name="keywords"
          content="Hiten Prasad, Full-Stack Developer, MERN Stack, React, Node.js, Web Developer, Portfolio"
        />
        <meta
          property="og:title"
          content="Hiten Prasad — Full-Stack Developer"
        />
        <meta
          property="og:description"
          content="Explore full-stack web applications, REST APIs, and modern responsive projects by Hiten Prasad."
        />
        <meta property="og:type" content="website" />
      </Head>
      <div
        id="scrollProgressBar"
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400 z-[100] transition-all duration-150"
        style={{ width: 0 }}
      ></div>
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none -z-20 opacity-70"></div>
      <div className="fixed -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[450px] rounded-full bg-gradient-to-br from-violet-600/15 via-fuchsia-500/10 to-amber-400/10 blur-[130px] -z-10 pointer-events-none dark:from-violet-700/25 dark:via-purple-800/20 dark:to-cyan-600/10"></div>
      <div className="fixed top-[45%] -right-40 w-[500px] h-[400px] rounded-full bg-violet-600/10 blur-[140px] -z-10 pointer-events-none dark:bg-indigo-600/15"></div>
      <div className="fixed bottom-10 -left-40 w-[500px] h-[400px] rounded-full bg-amber-500/10 blur-[140px] -z-10 pointer-events-none dark:bg-violet-900/15"></div>

      <header className="fixed top-0 left-0 w-full z-50">
        <nav className="w-full px-6 lg:px-[8%] py-3.5 flex items-center justify-between transition-all duration-300">
          <a
            href="#top"
            className="flex items-center gap-2 group focus:outline-none"
          >
            <img
              className="w-28 cursor-pointer dark:hidden transition-transform group-hover:scale-105"
              src="/images/logo.webp"
              alt="Hiten Prasad Logo"
            />
            <img
              className="w-28 cursor-pointer hidden dark:block transition-transform group-hover:scale-105"
              src="/images/logo-white.webp"
              alt="Hiten Prasad Logo"
            />
          </a>

          <ul className="hidden lg:flex items-center gap-7 lg:gap-8 rounded-full px-8 py-2 bg-white/70 backdrop-blur-xl shadow-sm border border-zinc-200/80 font-medium text-[14.5px] text-zinc-600 dark:border-white/10 dark:bg-zinc-900/60 dark:text-zinc-300">
            <li>
              <a
                href="#top"
                className="nav-link py-1 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="nav-link py-1 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="nav-link py-1 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#work"
                className="nav-link py-1 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#process"
                className="nav-link py-1 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                Process
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="nav-link py-1 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleTheme()}
              aria-label="Toggle Theme"
              title="Toggle theme"
              className="p-2.5 rounded-full border border-zinc-200/80 bg-white/60 dark:border-white/10 dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-300 group shadow-sm"
            >
              <svg
                className="w-4 h-4 text-zinc-700 dark:hidden group-hover:rotate-12 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
              <svg
                className="w-4 h-4 text-amber-300 hidden dark:block group-hover:rotate-45 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </button>
            <a
              href="#contact"
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 text-white font-medium text-xs tracking-wide uppercase hover:bg-gradient-to-r hover:from-violet-600 hover:to-amber-500 hover:shadow-lg hover:shadow-violet-500/25 dark:bg-white dark:text-zinc-900 dark:hover:text-white transition-all duration-300 group"
            >
              <span>Let's Talk</span>
              <svg
                className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </a>
            <button
              className="block lg:hidden p-2 rounded-xl border border-zinc-200/80 bg-white/70 dark:border-white/10 dark:bg-zinc-900/60"
              aria-controls="sideMenu"
              aria-expanded="false"
              onClick={openMenu}
              aria-label="Open Navigation Menu"
            >
              <svg
                className="w-6 h-6 text-zinc-800 dark:text-zinc-100"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="menuOverlay"
        onClick={() => closeMenu()}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] opacity-0 pointer-events-none transition-opacity duration-300 lg:hidden"
      ></div>
      <div
        id="sideMenu"
        inert={true}
        className="fixed top-0 right-0 bottom-0 w-72 z-[70] h-screen bg-white/95 dark:bg-[#0c0d14]/95 backdrop-blur-2xl border-l border-zinc-200/80 dark:border-white/10 shadow-2xl transition-transform duration-300 translate-x-full lg:hidden flex flex-col justify-between p-8"
      >
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-zinc-200/70 dark:border-white/10">
            <img
              src="/images/logo.webp"
              alt="Hiten Prasad"
              className="w-24 dark:hidden"
            />
            <img
              src="/images/logo-white.webp"
              alt="Hiten Prasad"
              className="w-24 hidden dark:block"
            />
            <button
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              onClick={() => closeMenu()}
              aria-label="Close Menu"
            >
              <svg
                className="w-5 h-5 text-zinc-600 dark:text-zinc-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <ul className="flex flex-col gap-4 mt-8 font-medium text-base text-zinc-700 dark:text-zinc-200">
            <li>
              <a
                href="#top"
                onClick={() => closeMenu()}
                className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-violet-500/10 hover:text-violet-600 dark:hover:text-violet-400 transition-all"
              >
                <span>Home</span>
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={() => closeMenu()}
                className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-violet-500/10 hover:text-violet-600 dark:hover:text-violet-400 transition-all"
              >
                <span>About</span>
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={() => closeMenu()}
                className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-violet-500/10 hover:text-violet-600 dark:hover:text-violet-400 transition-all"
              >
                <span>Services</span>
              </a>
            </li>
            <li>
              <a
                href="#work"
                onClick={() => closeMenu()}
                className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-violet-500/10 hover:text-violet-600 dark:hover:text-violet-400 transition-all"
              >
                <span>Projects</span>
              </a>
            </li>
            <li>
              <a
                href="#process"
                onClick={() => closeMenu()}
                className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-violet-500/10 hover:text-violet-600 dark:hover:text-violet-400 transition-all"
              >
                <span>Process</span>
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={() => closeMenu()}
                className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-violet-500/10 hover:text-violet-600 dark:hover:text-violet-400 transition-all"
              >
                <span>Contact</span>
              </a>
            </li>
          </ul>
        </div>
        <div className="pt-6 border-t border-zinc-200/70 dark:border-white/10 flex flex-col gap-3">
          <a
            href="mailto:connect.hiten@gmail.com"
            className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-violet-600 transition-colors"
          >
            connect.hiten@gmail.com
          </a>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Hiten372"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 dark:text-zinc-400 hover:text-violet-600 transition-colors"
              aria-label="GitHub"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://in.linkedin.com/in/hitenprasad"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 dark:text-zinc-400 hover:text-violet-600 transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <main>
        <section
          id="top"
          className="mx-auto grid w-[90%] max-w-[1280px] items-center gap-10 pb-16 pt-28 lg:grid-cols-[1.18fr_1fr] lg:pt-36"
        >
          <div className="intro flex flex-col items-center gap-5 text-center lg:items-start lg:text-left">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 shadow-sm transition-transform hover:scale-105">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Freelance &amp; Full-Time Roles</span>
            </div>

            <div className="flex items-center gap-2 text-base sm:text-lg text-zinc-600 dark:text-zinc-300 font-medium">
              <span>Hello, I'm</span>
              <span className="text-zinc-900 dark:text-white font-semibold">
                Hiten Prasad
              </span>
              <img
                src="/images/hand-icon.png"
                alt="Waving hand"
                className="w-5 inline-block animate-bounce"
              />
            </div>

            <h1 className="text-6xl sm:text-8xl lg:text-[clamp(5rem,7.4vw,7rem)] font-bold tracking-[-.065em] leading-[.98] text-zinc-900 dark:text-white">
              Full-Stack
              <span className="bg-gradient-to-r block from-violet-600 via-indigo-500 to-sky-500 bg-clip-text text-transparent">
                Developer
              </span>
            </h1>

            <div className="h-8 flex items-center justify-center font-mono text-sm sm:text-base text-zinc-700 dark:text-zinc-300">
              <span className="text-zinc-400 mr-2">&gt;</span>
              <span
                id="typingText"
                className="font-semibold text-violet-600 dark:text-violet-400"
              >
                Full-Stack Developer
              </span>
              <span className="animate-pulse ml-0.5 text-violet-500">|</span>
            </div>

            <p className="max-w-2xl mx-auto text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed">
              I design and engineer complete web applications with clean
              frontend interfaces, robust REST APIs, and scalable databases.
              Focused on clean code, responsiveness, and performance.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-2">
              <a
                href="#work"
                className="px-7 py-3 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-500 text-white font-medium text-sm flex items-center gap-2 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              >
                <span>Explore Projects</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </a>
              <a
                href="#contact"
                className="px-7 py-3 rounded-full border border-zinc-300/80 bg-white/80 backdrop-blur-sm text-zinc-800 font-medium text-sm flex items-center gap-2 hover:bg-zinc-100 hover:border-zinc-400 hover:-translate-y-0.5 active:translate-y-0 dark:bg-white/[0.05] dark:text-white dark:border-white/15 dark:hover:bg-white/[0.1] transition-all duration-300 shadow-sm"
              >
                <span>Get in Touch</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
              <button
                onClick={() =>
                  copyToClipboard(
                    "connect.hiten@gmail.com",
                    "Email copied to clipboard!",
                  )
                }
                title="Copy email to clipboard"
                className="px-5 py-3 rounded-full border border-zinc-200/80 bg-white/60 dark:border-white/10 dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-300 hover:text-violet-600 dark:hover:text-violet-400 text-sm font-medium flex items-center gap-2 hover:-translate-y-0.5 transition-all shadow-sm"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
                <span>Copy Email</span>
              </button>
            </div>

            <div className="flex items-center gap-4 mt-2">
              <a
                href="https://github.com/Hiten372"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-full border border-zinc-200/80 bg-white/70 dark:border-white/10 dark:bg-white/[0.04] text-zinc-600 dark:text-zinc-400 hover:text-violet-600 dark:hover:text-violet-400 hover:scale-110 transition-all shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://in.linkedin.com/in/hitenprasad"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-full border border-zinc-200/80 bg-white/70 dark:border-white/10 dark:bg-white/[0.04] text-zinc-600 dark:text-zinc-400 hover:text-violet-600 dark:hover:text-violet-400 hover:scale-110 transition-all shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="mailto:connect.hiten@gmail.com"
                aria-label="Direct Email"
                className="p-2.5 rounded-full border border-zinc-200/80 bg-white/70 dark:border-white/10 dark:bg-white/[0.04] text-zinc-600 dark:text-zinc-400 hover:text-violet-600 dark:hover:text-violet-400 hover:scale-110 transition-all shadow-sm"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </a>
            </div>
          </div>
          <Sculpture />
          <div className="stats grid grid-cols-2 sm:grid-cols-4 gap-y-6 w-full lg:col-span-2">
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
                4+
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Live Projects
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-violet-600 dark:text-violet-400">
                MERN
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Full-Stack Tech
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
                100%
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Responsive UI
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                &lt;24h
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Fast Response
              </span>
            </div>
          </div>
        </section>

        <About technologies={technologies} />

        <Services />

        <Projects projects={projects} />

        <Process />

        <Contact />
      </main>

      <footer className="w-full border-t border-zinc-200/80 dark:border-white/10 pt-16 pb-12 mt-16 bg-white/40 dark:bg-black/30 backdrop-blur-md">
        <div className="w-11/12 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-3">
            <a href="#top" className="focus:outline-none">
              <img
                src="/images/logo.webp"
                alt="Hiten Prasad"
                className="w-28 dark:hidden"
              />
              <img
                src="/images/logo-white.webp"
                alt="Hiten Prasad"
                className="w-28 hidden dark:block"
              />
            </a>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-xs">
              Full-Stack Developer crafting high-performance, accessible, and
              scalable web solutions.
            </p>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-600 dark:text-zinc-400 font-medium">
            <li>
              <a
                href="#top"
                className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#work"
                className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#process"
                className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                Process
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Hiten372"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-full border border-zinc-200/80 bg-white/70 dark:border-white/10 dark:bg-white/[0.04] text-zinc-600 dark:text-zinc-400 hover:text-violet-600 dark:hover:text-violet-400 hover:scale-110 transition-all shadow-sm"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://in.linkedin.com/in/hitenprasad"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-full border border-zinc-200/80 bg-white/70 dark:border-white/10 dark:bg-white/[0.04] text-zinc-600 dark:text-zinc-400 hover:text-violet-600 dark:hover:text-violet-400 hover:scale-110 transition-all shadow-sm"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a
              href="mailto:connect.hiten@gmail.com"
              aria-label="Direct Email"
              className="p-2.5 rounded-full border border-zinc-200/80 bg-white/70 dark:border-white/10 dark:bg-white/[0.04] text-zinc-600 dark:text-zinc-400 hover:text-violet-600 dark:hover:text-violet-400 hover:scale-110 transition-all shadow-sm"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </a>
          </div>
        </div>
        <div className="w-11/12 max-w-6xl mx-auto border-t border-zinc-200/60 dark:border-white/5 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 dark:text-zinc-500 gap-4">
          <p>&copy; 2026 Hiten Prasad. All rights reserved.</p>
          <p>Built with Tailwind CSS &amp; Modern JavaScript</p>
        </div>
      </footer>

      <button
        id="backToTop"
        onClick={() => scrollToTop()}
        aria-label="Scroll to top"
        title="Scroll to top"
        className="fixed bottom-6 right-6 p-3 rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-xl opacity-0 pointer-events-none translate-y-4 hover:-translate-y-1 transition-all duration-300 z-40 focus:outline-none"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>
    </>
  );
}
function About({ technologies }) {
  return (
    <section id="about" className="w-full px-5 sm:px-[5%] py-20 scroll-mt-16">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-violet-600 bg-violet-500/10 dark:text-violet-400 border border-violet-500/20">
          Introduction
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-zinc-900 dark:text-white">
          About Me
        </h2>
        <div className="w-12 h-1 bg-gradient-to-r from-violet-600 to-amber-500 rounded-full mx-auto mt-4"></div>
      </div>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 grid items-center gap-10 sm:grid-cols-[minmax(0,25%)_1fr] lg:gap-16">
          <div className="relative mx-auto w-44 sm:ml-0 sm:w-full sm:max-w-64">
            <div className="relative rounded-3xl overflow-hidden border border-zinc-200/80 dark:border-white/10 shadow-2xl bg-zinc-100 dark:bg-zinc-800">
              <img
                src="/images/profile-full.webp"
                width="780"
                height="1008"
                loading="lazy"
                alt="Hiten Prasad Full Portrait"
                className="w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="bg-white dark:bg-[#12131c] w-16 lg:w-20 aspect-square absolute -right-3 -bottom-4 rounded-full shadow-xl border border-zinc-200/80 dark:border-white/15 flex items-center justify-center p-1">
              <img
                src="/images/circular-text.webp"
                loading="lazy"
                alt="Full Stack Developer"
                className="w-full animate-spin_slow"
              />
              <img
                src="/images/developer.webp"
                loading="lazy"
                alt=""
                className="w-6 lg:w-7 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              />
            </div>
          </div>
          <div className="min-w-0">
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-4">
              Building reliable web apps with passion and precision.
            </h3>
            <p className="text-zinc-600 dark:text-zinc-300 text-base lg:text-lg leading-relaxed mb-5">
              I'm{" "}
              <strong className="text-zinc-900 dark:text-white">
                Hiten Prasad
              </strong>
              , a Full-Stack Developer based in India. Holding a Bachelor of
              Computer Application (BCA), I've dedicated my journey to
              transforming ideas into fully operational digital products with
              clean architectures and seamless user experiences.
            </p>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
              From architecting RESTful APIs and database schemas to fine-tuning
              responsive interfaces down to the pixel, I care deeply about
              writing maintainable code that scales smoothly.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div data-accent="violet" className="spotlight-card detail-card p-5">
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center mb-3">
              <svg
                className="w-5 h-5 text-violet-600 dark:text-violet-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
            </div>
            <h4 className="font-semibold text-zinc-900 dark:text-white text-base mb-1">
              Languages &amp; UI
            </h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              JavaScript (ES6+), React.js, HTML5, CSS3, Tailwind CSS
            </p>
          </div>
          <div data-accent="pink" className="spotlight-card detail-card p-5">
            <div className="w-10 h-10 rounded-xl bg-fuchsia-500/10 flex items-center justify-center mb-3">
              <svg
                className="w-5 h-5 text-fuchsia-600 dark:text-fuchsia-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
                />
              </svg>
            </div>
            <h4 className="font-semibold text-zinc-900 dark:text-white text-base mb-1">
              Backend &amp; DB
            </h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Node.js, Express.js, REST APIs, MongoDB, Authentication
            </p>
          </div>
          <div data-accent="blue" className="spotlight-card detail-card p-5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-3">
              <svg
                className="w-5 h-5 text-blue-600 dark:text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 14l9-5-9-5-9 5 9 5zM12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                />
              </svg>
            </div>
            <h4 className="font-semibold text-zinc-900 dark:text-white text-base mb-1">
              Education
            </h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Bachelor of Computer Application (BCA)
            </p>
          </div>
        </div>
        <TechnologyRows rows={technologies} />
      </div>
    </section>
  );
}
function Services() {
  return (
    <section
      id="services"
      className="w-full px-4 sm:px-[5%] py-20 scroll-mt-16"
    >
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-violet-600 bg-violet-500/10 dark:text-violet-400 border border-violet-500/20">
          Capabilities
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-zinc-900 dark:text-white">
          What I Offer
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-base mt-3">
          Full-cycle development solutions to help build, launch, and scale
          modern web applications.
        </p>
        <div className="w-12 h-1 bg-gradient-to-r from-violet-600 to-amber-500 rounded-full mx-auto mt-4"></div>
      </div>
      <ServiceCards />
    </section>
  );
}
function Projects({ projects }) {
  return (
    <section id="work" className="w-full px-4 sm:px-[5%] py-20 scroll-mt-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-violet-600 bg-violet-500/10 dark:text-violet-400 border border-violet-500/20">
          Portfolio
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-zinc-900 dark:text-white">
          Featured Projects
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-base mt-3">
          Real-world applications showcasing full-stack development, API
          integrations, and intuitive UI engineering.
        </p>
        <div className="w-12 h-1 bg-gradient-to-r from-violet-600 to-amber-500 rounded-full mx-auto mt-4"></div>
      </div>

      <ProjectCards projects={projects} />
    </section>
  );
}
function Process() {
  return (
    <section
      id="process"
      className="w-full px-4 sm:px-[5%] py-20 scroll-mt-16 bg-zinc-50/50 dark:bg-zinc-900/30 border-y border-zinc-200/60 dark:border-white/5"
    >
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-violet-600 bg-violet-500/10 dark:text-violet-400 border border-violet-500/20">
          Workflow
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-zinc-900 dark:text-white">
          How I Build Products
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-base mt-3">
          A structured, quality-first approach to delivering reliable software
          from concept to deployment.
        </p>
        <div className="w-12 h-1 bg-gradient-to-r from-violet-600 to-amber-500 rounded-full mx-auto mt-4"></div>
      </div>
      <ProcessCards />
    </section>
  );
}
function Contact() {
  return (
    <section id="contact" className="w-full px-4 sm:px-[5%] py-20 scroll-mt-16">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-violet-600 bg-violet-500/10 dark:text-violet-400 border border-violet-500/20">
          Let's Talk
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-zinc-900 dark:text-white">
          Get In Touch
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-base mt-3">
          Have a project in mind, an open position, or just want to say hi?
          Let's connect!
        </p>
        <div className="w-12 h-1 bg-gradient-to-r from-violet-600 to-amber-500 rounded-full mx-auto mt-4"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 max-w-6xl mx-auto">
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
              Let's build something remarkable together.
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
              Whether you need a full-stack web application, a responsive
              frontend, or API integration, I'm ready to help bring your ideas
              to life.
            </p>

            <div className="spotlight-card contact-detail qr-card p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <div className="p-2 bg-white rounded-xl shadow-sm border border-zinc-200/60 dark:border-white/10 flex-shrink-0">
                <img
                  src="/images/contact_qr.png"
                  alt="Contact QR Code"
                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain"
                />
              </div>
              <div className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                  Quick Connect
                </span>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-white">
                  Scan to Call or Email
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Scan to open contact details directly on your phone, or{" "}
                  <a
                    href="/contact"
                    target="_blank"
                    className="text-violet-600 dark:text-violet-400 underline hover:text-violet-500"
                  >
                    open page
                  </a>
                  .
                </p>
              </div>
            </div>
            <div className="spotlight-card contact-detail p-4 sm:p-5 flex items-center justify-between gap-2">
              <div className="min-w-0 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-600 dark:text-violet-400 flex-shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 block">
                    Direct Email
                  </span>
                  <a
                    href="mailto:connect.hiten@gmail.com"
                    style={{ overflowWrap: "anywhere" }}
                    className="text-sm font-semibold text-zinc-900 dark:text-white hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                  >
                    connect.hiten@gmail.com
                  </a>
                </div>
              </div>
              <button
                onClick={() =>
                  copyToClipboard("connect.hiten@gmail.com", "Email copied!")
                }
                title="Copy email address"
                aria-label="Copy email address"
                className="p-2 rounded-lg border border-zinc-200/80 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors relative z-10"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              </button>
            </div>

            <div className="spotlight-card contact-detail p-4 sm:p-5 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 flex-shrink-0">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div>
                <span className="text-xs text-zinc-500 dark:text-zinc-400 block">
                  Location
                </span>
                <span className="text-sm font-semibold text-zinc-900 dark:text-white">
                  India (Open to Remote Worldwide)
                </span>
              </div>
            </div>
            <div className="spotlight-card contact-detail p-4 sm:p-5 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400 flex-shrink-0">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <span className="text-xs text-zinc-500 dark:text-zinc-400 block">
                  Response Time
                </span>
                <span className="text-sm font-semibold text-zinc-900 dark:text-white">
                  Within 24 Hours
                </span>
              </div>
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3 block">
              Connect on Social Platforms
            </span>
            <div className="flex items-center gap-3">
              <a
                href="https://in.linkedin.com/in/hitenprasad"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-zinc-200/80 bg-white/70 dark:border-white/10 dark:bg-white/[0.04] text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/Hiten372"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-zinc-200/80 bg-white/70 dark:border-white/10 dark:bg-white/[0.04] text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="spotlight-card message-card p-5 sm:p-9">
            <h4 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">
              Send a Message
            </h4>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6">
              Fill in the details below and I'll get back to you promptly.
            </p>

            <form
              id="form"
              action="/api/contact"
              method="POST"
              className="space-y-5 relative z-10"
            >
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"

                tabIndex="-1"
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="cf-name"
                    className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="cf-name"
                    maxLength={100}
                    type="text"
                    name="name"
                    placeholder="e.g. Alex Smith"
                    required
                    className="w-full px-4 py-3 outline-none border border-zinc-200/90 rounded-xl bg-white/70 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:bg-white/[0.04] dark:border-white/10 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-violet-400 transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cf-email"
                    className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="cf-email"
                    maxLength={254}
                    type="email"
                    name="email"
                    placeholder="alex@example.com"
                    required
                    className="w-full px-4 py-3 outline-none border border-zinc-200/90 rounded-xl bg-white/70 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:bg-white/[0.04] dark:border-white/10 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-violet-400 transition-all"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="cf-type"
                  className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  Subject / Project Type
                </label>
                <input
                  id="cf-type"
                  maxLength={150}
                  type="text"
                  name="project_type"
                  placeholder="e.g. Full-Stack Web App, Freelance Project, Full-Time Role"
                  className="w-full px-4 py-3 outline-none border border-zinc-200/90 rounded-xl bg-white/70 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:bg-white/[0.04] dark:border-white/10 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-violet-400 transition-all"
                />
              </div>
              <div>
                <label
                  htmlFor="cf-msg"
                  className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  Your Message
                </label>
                <textarea
                  id="cf-msg"
                  maxLength={5000}
                  name="message"
                  rows="4"
                  placeholder="Tell me about your project, timeline, and goals..."
                  required
                  className="resize-none w-full px-4 py-3 outline-none border border-zinc-200/90 rounded-xl bg-white/70 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:bg-white/[0.04] dark:border-white/10 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-violet-400 transition-all"
                ></textarea>
              </div>

              <p
                id="formResult"
                className="text-center text-sm font-medium"
                role="status"
                aria-live="polite"
              ></p>

              <button
                type="submit"
                id="contactSubmit"
                className="w-full py-3.5 px-8 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group shadow-md"
              >
                <svg
                  id="buttonSpinner"
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white hidden"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span id="buttonText">Send Message</span>
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export async function getServerSideProps({ res }) {
  res.setHeader("Cache-Control", "private, no-store");
  const { readProjects } = await import("../lib/database");
  try {
    const { projects, technologies } = await readProjects();
    return { props: { projects, technologies } };
  } catch (error) {
    console.error("Portfolio database read failed", error.name, error.code);
    const { projects } = await import("../lib/projects");
    return { props: { projects } };
  }
}
