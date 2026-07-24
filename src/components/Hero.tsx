"use client";

import { Button, Link } from "@heroui/react";
import { FaGithub, FaLinkedin, FaDownload, FaFacebook } from "react-icons/fa";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  // Animation variants for smooth staggered loading
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[85vh] max-w-7xl mx-auto flex-col-reverse items-center justify-center gap-12 px-6 pt-32 pb-16 md:flex-row md:justify-between md:pt-24"
    >
      {/* Left Column: Text & Buttons */}
      <motion.div
        className="flex flex-1 flex-col items-center text-center md:items-start md:text-left"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          variants={itemVariants}
          className="mb-2 inline-block rounded-full bg-[#CFEBFF] px-3 py-1 text-sm font-semibold text-slate-700"
        >
          📍 Dhaka, Bangladesh
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="mb-4 text-4xl font-extrabold tracking-tight text-slate-800 sm:text-5xl lg:text-6xl"
        >
          <span className="block md:inline">Hi, I&apos;m </span>
          <span className="text-[#FFBE91] whitespace-nowrap">
            Zobaer Mahmud Zisan
          </span>
        </motion.h1>

        <motion.h2
          variants={itemVariants}
          className="mb-6 text-xl font-semibold text-slate-600 sm:text-2xl"
        >
          Full Stack Developer | MERN Stack Enthusiast
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="mb-8 max-w-lg text-lg leading-relaxed text-slate-600"
        >
          I build scalable, modern web applications using the MERN stack. When
          I&apos;m not coding UIs or designing databases, I&apos;m usually
          exploring hardware interfacing and machine learning.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          {/* Resume Download Button - Using standard <a> tag for downloads */}
          <a
            href="/Zobaer_Mahmud_Zisan_CV.pdf"
            download="Zobaer_Mahmud_Zisan_CV.pdf"
          >
            <Button
              size="lg"
              className="bg-[#f8dbbb] text-slate-800 font-bold shadow-sm hover:scale-105 transition-transform"
            >
              <FaDownload />
              Download CV
            </Button>
          </a>

          {/* Social Links - Added target="_blank" */}
          <div className="flex items-center gap-4 ml-2">
            <Link
              href="https://github.com/Zisan-000"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <div className="p-3 rounded-full bg-white/50 text-slate-700 hover:bg-[#CFEBFF] hover:text-slate-900 transition-all shadow-sm">
                <FaGithub className="text-xl" />
              </div>
            </Link>
            <Link
              href="https://www.linkedin.com/in/zobaer-mahmud-zisan-0bb61430b/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <div className="p-3 rounded-full bg-white/50 text-slate-700 hover:bg-[#CFEBFF] hover:text-slate-900 transition-all shadow-sm">
                <FaLinkedin className="text-xl" />
              </div>
            </Link>
            <Link
              href="https://www.facebook.com/zobaermahmud.zisan.18"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <div className="p-3 rounded-full bg-white/50 text-slate-700 hover:bg-[#CFEBFF] hover:text-slate-900 transition-all shadow-sm">
                <FaFacebook className="text-xl" />
              </div>
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* Right Column: Profile Image */}
      <motion.div
        className="flex flex-1 justify-center md:justify-end"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="relative h-64 w-64 sm:h-80 sm:w-80">
          {/* Decorative background blob/circle */}
          <div className="absolute inset-0 rounded-full bg-[#f8dbbb] blur-2xl opacity-60"></div>

          {/* Main Image Container */}
          <div className="relative z-10 h-full w-full overflow-hidden rounded-full border-4 border-white shadow-xl bg-[#FFFCE1]">
            {/* Removed /public from the src path */}
            <Image
              width={400}
              height={400}
              src="/own.JPG"
              alt="Zobaer Mahmud Zisan"
              className="h-full w-full object-cover"
              priority
            />
          </div>

          {/* Floating tech badge */}
          <motion.div
            className="absolute bottom-4 right-4 z-20 rounded-full bg-white p-3 shadow-lg"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          >
            <span className="text-2xl">💻</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
