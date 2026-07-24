"use client";

import { motion } from "framer-motion";
import { Card } from "@heroui/react";
import { FaGraduationCap } from "react-icons/fa";

export default function Education() {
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
    <section id="education" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
        className="space-y-12"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-800">
            Educational <span className="text-[#FFBE91]">Background</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            My academic foundation in computer science and software engineering.
          </p>
        </motion.div>

        {/* Education Card */}
        <motion.div variants={itemVariants} className="max-w-3xl mx-auto">
          <Card className="border-none shadow-md bg-white/60 backdrop-blur-sm p-2 sm:p-4">
            <Card.Header className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6">
              <div className="p-5 rounded-2xl bg-[#9BCEC1]/30 text-slate-700 shadow-sm shrink-0">
                <FaGraduationCap className="text-4xl" />
              </div>

              <div className="flex flex-col w-full">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                  <Card.Title className="font-extrabold text-2xl text-slate-800">
                    Bachelor of Science in Computer Science and Engineering
                    (CSE)
                  </Card.Title>
                </div>

                <Card.Description className="text-lg font-semibold text-slate-600 mb-2">
                  BRAC University, Dhaka, Bangladesh
                </Card.Description>

                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <span className="px-3 py-1 text-sm font-bold text-slate-700 rounded-md bg-[#FFEBD3]/50 border border-white">
                    CGPA: 3.41 / 4.00
                  </span>
                  <span className="px-3 py-1 text-sm font-bold text-slate-700 rounded-md bg-[#FFB6A6]/30 border border-white">
                    Graduated
                  </span>
                </div>
              </div>
            </Card.Header>
            <Card.Content className="hidden" />
          </Card>
        </motion.div>
      </motion.div>
    </section>
  );
}
