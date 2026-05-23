"use client";

import Link from "next/link";
import Image from "next/image";
import {
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  Moon,
  Sun,
  Lock,
  LogIn,
  Menu,
  X,
  MessagesSquare,
  Gem,
  Music2,
} from "lucide-react";

export default function HomePage() {
  const targetDate = useRef(
    new Date("2026-06-01T18:00:00").getTime()
  ).current;

  const calculateTimeLeft = useCallback(() => {
    const difference =
      targetDate - new Date().getTime();

    if (difference <= 0) {
      return {
        days: "00",
        hours: "00",
        minutes: "00",
        seconds: "00",
      };
    }

    return {
      days: String(
        Math.floor(
          difference / (1000 * 60 * 60 * 24)
        )
      ).padStart(2, "0"),

      hours: String(
        Math.floor(
          (difference / (1000 * 60 * 60)) % 24
        )
      ).padStart(2, "0"),

      minutes: String(
        Math.floor(
          (difference / 1000 / 60) % 60
        )
      ).padStart(2, "0"),

      seconds: String(
        Math.floor(
          (difference / 1000) % 60
        )
      ).padStart(2, "0"),
    };
  }, [targetDate]);

  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") {
      return true;
    }

    const savedTheme =
      localStorage.getItem("tnx-theme");

    return savedTheme !== "light";
  });

  const [mobileMenu, setMobileMenu] =
    useState(false);

  useEffect(() => {
    localStorage.setItem(
      "tnx-theme",
      darkMode ? "dark" : "light"
    );

    document.documentElement.classList.toggle(
      "dark",
      darkMode
    );
  }, [darkMode]);

  useEffect(() => {
    const updateTime = () => {
      setTimeLeft(calculateTimeLeft());
    };

    updateTime();

    const interval = setInterval(
      updateTime,
      1000
    );

    return () => clearInterval(interval);
  }, [calculateTimeLeft]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenu(false);
      }
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () =>
      window.removeEventListener(
        "resize",
        handleResize
      );
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenu
      ? "hidden"
      : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileMenu]);

  const navItems = [
    { name: "HOME", href: "/" },
    { name: "STATUS", href: "/status" },
    { name: "RULES", href: "/rules" },
    { name: "INFO", href: "/info" },
    { name: "STAFF", href: "/staff" },
  ];

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key="homepage"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -18 }}
        transition={{
          duration: 0.55,
          ease: "easeOut",
        }}
        className={`relative min-h-screen overflow-hidden transition-all duration-700 ${
          darkMode
            ? "bg-[#050816] text-[#dbeafe]"
            : "bg-[#edf5ff] text-white"
        }`}
      >
        {/* bg */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className={`absolute inset-0 transition-all duration-700 ${
            darkMode
              ? "bg-[radial-gradient(circle_at_top_left,#172554_0%,#1e1b4b_45%,#312e81_100%)]"
              : "bg-[radial-gradient(circle_at_top_left,#8ED1A6_0%,#8EA6D6_45%,#9d87f5_100%)]"
          } opacity-95`}
        />

        {/* flashbang */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-[10%] top-[12%] h-[260px] w-[260px] rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="absolute bottom-[10%] right-[10%] h-[320px] w-[320px] rounded-full bg-fuchsia-500/10 blur-3xl" />
        </div>

        {/* navigational bar thing */}
        <motion.header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className={`relative z-50 mx-auto mt-5 flex w-[95%] max-w-[1800px] items-center justify-between rounded-[30px] border border-white/20 px-5 py-4 backdrop-blur-xl transition-all duration-700 lg:px-7 ${
            darkMode
              ? "bg-[#0f172acc]"
              : "bg-white/10"
          }`}
        >
          {/* left */}
          <div className="flex items-center gap-3 sm:gap-4">
            <motion.div
              animate={{
                y: [0, -4, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Image
                src="/tnx-logo.png"
                alt="TNX"
                width={58}
                height={58}
                priority
                className="w-[42px] opacity-95 sm:w-[58px]"
              />
            </motion.div>

            <div className="leading-none">
              <h1
                style={{
                  fontFamily: "Orbitron",
                }}
                className={`text-[1.2rem] font-black tracking-[0.14em] drop-shadow-md sm:text-[2rem] ${
                  darkMode
                    ? "text-[#dbeafe]"
                    : "text-white"
                }`}
              >
                TERRA NOVA
              </h1>

              <p
                className={`mt-1 text-[0.7rem] font-semibold tracking-[0.45em] sm:text-[1rem] ${
                  darkMode
                    ? "text-[#9cc4ff]"
                    : "text-[#cfe0ff]"
                }`}
              >
                MC | TNX
              </p>
            </div>
          </div>

          {/* desktop navigation */}
          <nav className="hidden items-center gap-6 lg:flex xl:gap-10">
            {navItems.map((item, i) => (
              <motion.div
                whileHover={{ y: -2 }}
                key={i}
              >
                <Link
                  href={item.href}
                  className={`text-[0.82rem] font-bold tracking-[0.18em] transition-all duration-300 hover:text-[#bfffd2] xl:text-[0.95rem] ${
                    item.name === "HOME"
                      ? "text-[#bfffd2]"
                      : darkMode
                      ? "text-[#dbeafe]/90"
                      : "text-white/90"
                  }`}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* right */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* dark, light toggle slide button thing */}
            <button
              aria-label="Toggle Theme"
              onClick={() =>
                setDarkMode(!darkMode)
              }
              className={`flex h-11 w-20 items-center rounded-full border px-2 transition-all duration-500 sm:h-14 sm:w-24 ${
                darkMode
                  ? "border-[#8EA6D6]/20 bg-[#111827]"
                  : "border-white/20 bg-[#314472]/70"
              }`}
            >
              <motion.div
                layout
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 20,
                }}
                className={`flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#8ED1A6] to-[#8EA6D6] shadow-lg sm:h-10 sm:w-10 ${
                  darkMode
                    ? "translate-x-9 sm:translate-x-10"
                    : "translate-x-0"
                }`}
              >
                {darkMode ? (
                  <Moon className="h-4 w-4 text-white sm:h-5 sm:w-5" />
                ) : (
                  <Sun className="h-4 w-4 text-white sm:h-5 sm:w-5" />
                )}
              </motion.div>
            </button>

            {/* sign in booton */}
            <motion.button
              whileHover={{
                scale: 1.04,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className={`hidden items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-bold tracking-[0.15em] transition-all md:flex ${
                darkMode
                  ? "border-[#8EA6D6]/20 bg-[#111827]/80 text-[#dbeafe] hover:bg-[#1a2338]"
                  : "border-white/20 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <LogIn className="h-4 w-4" />
              SIGN IN
            </motion.button>

            {/* la portable menu */}
            <button
              aria-label="Toggle Menu"
              onClick={() =>
                setMobileMenu(!mobileMenu)
              }
              className={`flex items-center justify-center rounded-2xl p-3 transition-all lg:hidden ${
                darkMode
                  ? "bg-[#111827]/80 text-[#dbeafe]"
                  : "bg-white/10 text-white"
              }`}
            >
              {mobileMenu ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* MOBILE DROPDOWN */}
          <AnimatePresence>
            {mobileMenu && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: -20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -20,
                }}
                transition={{
                  duration: 0.3,
                }}
                className={`absolute left-0 top-[105%] w-full rounded-[30px] border p-6 backdrop-blur-2xl lg:hidden ${
                  darkMode
                    ? "border-[#8EA6D6]/20 bg-[#0f172af2]"
                    : "border-white/20 bg-[#ffffff20]"
                }`}
              >
                <div className="flex flex-col gap-5">
                  {navItems.map((item, i) => (
                    <Link
                      key={i}
                      href={item.href}
                      onClick={() =>
                        setMobileMenu(false)
                      }
                      className={`text-lg font-bold tracking-[0.15em] transition-all ${
                        item.name === "HOME"
                          ? "text-[#bfffd2]"
                          : darkMode
                          ? "text-[#dbeafe]"
                          : "text-white"
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>

        {/* main */}
        <section className="relative z-10 mx-auto flex min-h-[85vh] max-w-[1900px] flex-col items-center justify-center gap-14 px-4 py-10 md:px-8 lg:px-12 xl:px-20 2xl:px-28">
          <div className="flex w-full flex-col items-center justify-center gap-14 2xl:flex-row 2xl:items-center 2xl:justify-between 2xl:gap-20">

            {/* left panel */}
            <motion.div
              initial={{
                opacity: 0,
                x: -40,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.2,
                duration: 0.8,
              }}
              className={`order-2 w-full max-w-[430px] rounded-[35px] border p-6 shadow-2xl backdrop-blur-xl transition-all duration-700 sm:p-8 2xl:order-1 ${
                darkMode
                  ? "border-[#8EA6D6]/20 bg-[#111827]/60"
                  : "border-white/30 bg-white/10"
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <motion.div
                  animate={{
                    rotate: [0, 3, -3, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                  }}
                  className="mb-5 rounded-3xl bg-gradient-to-br from-[#8ED1A6] to-[#d8a7ff] p-4 shadow-xl"
                >
                  <Lock className="h-8 w-8 text-white sm:h-10 sm:w-10" />
                </motion.div>

                <h2
                  style={{
                    fontFamily: "Orbitron",
                  }}
                  className={`text-[1.5rem] font-black tracking-[0.22em] sm:text-[2rem] ${
                    darkMode
                      ? "text-[#dbeafe]"
                      : "text-white"
                  }`}
                >
                  APPLICATIONS
                </h2>

                <div className="mt-4 h-[3px] w-28 rounded-full bg-gradient-to-r from-[#8ED1A6] to-[#d8a7ff] sm:w-32" />

                <p
                  className={`mt-6 text-[0.95rem] font-semibold tracking-[0.25em] sm:text-[1.1rem] ${
                    darkMode
                      ? "text-[#bfd4ff]"
                      : "text-white/90"
                  }`}
                >
                  OPENS IN
                </p>

                <div className="mt-8 grid grid-cols-4 gap-3 text-center sm:gap-5">
                  {Object.entries(timeLeft).map(
                    ([label, value]) => (
                      <motion.div
                        key={label}
                        whileHover={{
                          scale: 1.06,
                        }}
                      >
                        <div
                          className={`text-3xl font-black drop-shadow-lg sm:text-5xl ${
                            darkMode
                              ? "text-[#dbeafe]"
                              : "text-white"
                          }`}
                        >
                          {value}
                        </div>

                        <div
                          className={`mt-2 text-[10px] font-bold uppercase tracking-[0.2em] sm:text-xs ${
                            darkMode
                              ? "text-[#9fb8dd]"
                              : "text-white/70"
                          }`}
                        >
                          {label}
                        </div>
                      </motion.div>
                    )
                  )}
                </div>

                <p
                  className={`mt-8 text-base leading-relaxed sm:text-lg ${
                    darkMode
                      ? "text-[#bfd4ff]/80"
                      : "text-white/80"
                  }`}
                >
                  Applications are currently
                  closed.
                  <br />
                  Stay tuned for the next TNX
                  event.
                </p>

                <motion.button
                  whileHover={{
                    scale: 1.03,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                  className="mt-8 w-full rounded-2xl bg-[#5F74A8]/60 py-4 text-base font-bold tracking-[0.12em] text-[#dbeafe] backdrop-blur-lg transition-all hover:bg-[#5F74A8]/80 sm:py-5 sm:text-lg"
                >
                  APPLICATIONS CLOSED
                </motion.button>
              </div>
            </motion.div>

            {/* CENTER */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: 0.3,
                duration: 0.9,
              }}
              className="order-1 flex flex-1 flex-col items-center justify-center text-center 2xl:order-2"
            >
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src="/tnx-logo.png"
                  alt="TNX"
                  width={360}
                  height={360}
                  priority
                  className="w-[180px] opacity-95 drop-shadow-[0_0_90px_rgba(147,197,253,0.45)] sm:w-[260px] lg:w-[360px]"
                />
              </motion.div>

              <h1
                style={{
                  fontFamily: "Orbitron",
                }}
                className={`mt-2 text-[2.5rem] font-black uppercase leading-none tracking-[0.16em] drop-shadow-xl sm:text-[4rem] lg:text-[5rem] ${
                  darkMode
                    ? "text-[#dbeafe]"
                    : "text-white"
                }`}
              >
                TERRA NOVA
              </h1>

              <div className="mt-4 flex items-center gap-3 sm:gap-6">
                <div className="h-[4px] w-14 rounded-full bg-gradient-to-r from-[#8ED1A6] to-transparent sm:w-32 lg:w-40" />

                <p
                  style={{
                    fontFamily: "Orbitron",
                  }}
                  className={`text-[1rem] font-bold tracking-[0.35em] sm:text-[1.5rem] lg:text-[2rem] ${
                    darkMode
                      ? "text-[#9cc4ff]"
                      : "text-[#bfd4ff]"
                  }`}
                >
                  MC | TNX
                </p>

                <div className="h-[4px] w-14 rounded-full bg-gradient-to-l from-[#d6b3ff] to-transparent sm:w-32 lg:w-40" />
              </div>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              initial={{
                opacity: 0,
                x: 40,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.4,
                duration: 0.8,
              }}
              className="order-3 flex w-full max-w-[370px] flex-col gap-5 sm:gap-8"
            >
              <SocialCard
                href="https://discord.gg/dAah2f4mVF"
                title="JOIN THE DISCORD"
                description="Join our community"
                bg="bg-[#7289da]/20 hover:bg-[#7289da]/35"
                border="border-[#8EA6D6]/40"
                iconBg="bg-[#7289da]"
                icon={
                  <MessagesSquare className="h-8 w-8 text-white sm:h-10 sm:w-10" />
                }
              />

              <SocialCard
                href="https://www.youtube.com/@TerraNovaTNX"
                title="YOUTUBE"
                description="Watch our content"
                bg="bg-pink-400/15 hover:bg-pink-400/25"
                border="border-pink-300/40"
                iconBg="bg-gradient-to-br from-[#ff6b81] to-[#ff8fab]"
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="white"
                    className="h-8 w-8 sm:h-10 sm:w-10"
                  >
                    <path d="M21.8 8s-.2-1.4-.8-2c-.8-.8-1.7-.8-2.1-.9C15.9 5 12 5 12 5h0s-3.9 0-6.9.1c-.4 0-1.3.1-2.1.9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5C2 14.4 2.2 16 2.2 16s.2 1.4.8 2c.8.8 1.9.8 2.4.9 1.7.2 6.6.2 6.6.2s3.9 0 6.9-.1c.4 0 1.3-.1 2.1-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5C22 9.6 21.8 8 21.8 8ZM10 15.5v-7l6 3.5-6 3.5Z" />
                  </svg>
                }
              />

              <SocialCard
                href="https://www.patreon.com/cw/TerraNovaMinecraft"
                title="SUPPORT ON PATREON"
                description="Help support Terra Nova"
                bg="bg-[#8ED1A6]/15 hover:bg-[#8ED1A6]/25"
                border="border-[#8ED1A6]/40"
                iconBg="bg-gradient-to-br from-[#8ED1A6] to-[#5FA877]"
                icon={
                  <Gem className="h-8 w-8 text-white sm:h-10 sm:w-10" />
                }
              />

              <SocialCard
                href="https://www.tiktok.com/@mc_terra_nova"
                title="TIKTOK"
                description="Follow our short-form content"
                bg="bg-cyan-400/10 hover:bg-cyan-400/20"
                border="border-cyan-300/30"
                iconBg="bg-gradient-to-br from-cyan-400 to-fuchsia-500"
                icon={
                  <Music2 className="h-8 w-8 text-white sm:h-10 sm:w-10" />
                }
              />
            </motion.div>
          </div>
        </section>
      </motion.main>
    </AnimatePresence>
  );
}

type SocialCardProps = {
  href: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  bg: string;
  border: string;
  iconBg: string;
};

function SocialCard({
  href,
  title,
  description,
  icon,
  bg,
  border,
  iconBg,
}: SocialCardProps) {
  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        y: -2,
      }}
      whileTap={{
        scale: 0.98,
      }}
    >
      <Link
        href={href}
        target="_blank"
        className={`group flex items-center gap-4 rounded-[28px] border p-5 backdrop-blur-xl transition-all duration-300 sm:gap-5 sm:p-6 ${border} ${bg}`}
      >
        <div
          className={`rounded-3xl p-4 shadow-lg transition-all group-hover:rotate-6 sm:p-5 ${iconBg}`}
        >
          {icon}
        </div>

        <div>
          <h3 className="text-lg font-black tracking-[0.08em] text-[#dbeafe] sm:text-2xl">
            {title}
          </h3>

          <p className="mt-1 text-sm text-[#bfd4ff]/75 sm:text-lg">
            {description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}