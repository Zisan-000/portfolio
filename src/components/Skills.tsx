"use client";

import { motion } from "framer-motion";
import { Card } from "@heroui/react";
import { FaReact, FaServer, FaBrain, FaMicrochip } from "react-icons/fa";

export default function Skills() {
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

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <FaReact className="text-3xl text-slate-700" />,
      color: "bg-[#FFB6A6]/30",
      skills: [
        "JavaScript",
        "TypeScript",
        "HTML/CSS",
        "React.js",
        "Next.js",
        "Bootstrap",
        "Figma",
        "HeroUI",
      ],
    },
    {
      title: "Backend & Cloud",
      icon: <FaServer className="text-3xl text-slate-700" />,
      color: "bg-[#9BCEC1]/20",
      skills: [
        "Node.js",
        "Express",
        "MongoDB",
        "MySQL",
        "Firebase Auth",
        "Vercel",
        "Netlify",
      ],
    },
    {
      title: "AI, ML & Data Science",
      icon: <FaBrain className="text-3xl text-slate-700" />,
      color: "bg-[#67A2C5]/20",
      skills: [
        "Python",
        "PyTorch",
        "TensorFlow/Keras",
        "ScikitLearn",
        "OpenCV",
        "Pandas",
        "NumPy",
      ],
    },
    {
      title: "Hardware & Core Tools",
      icon: <FaMicrochip className="text-3xl text-slate-700" />,
      color: "bg-[#FFEBD3]/40",
      skills: [
        "Arduino",
        "Assembly (x86, 8051)",
        "Verilog/VHDL",
        "MATLAB",
        "Git",
        "Postman",
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto">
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
            Technical <span className="text-[#FFBE91]">Skills</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A comprehensive toolkit spanning full-stack web development, machine
            learning algorithms, and hardware interfacing.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full border-none shadow-md bg-white/60 backdrop-blur-sm overflow-visible">
                <Card.Header className="flex flex-row items-center gap-4 p-6 pb-2">
                  <div
                    className={`p-4 rounded-2xl ${category.color} shadow-sm shrink-0`}
                  >
                    {category.icon}
                  </div>
                  <Card.Title className="font-bold text-xl text-slate-800">
                    {category.title}
                  </Card.Title>
                  <Card.Description className="hidden" />
                </Card.Header>

                <Card.Content className="p-6 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        /* Removed bg-opacity-40 from the line below to prevent color conflicts */
                        className={`px-3 py-1.5 text-sm font-semibold text-slate-800 rounded-lg ${category.color} border border-white shadow-sm hover:scale-105 transition-transform cursor-default`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Card.Content>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
