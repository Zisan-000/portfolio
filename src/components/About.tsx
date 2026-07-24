"use client";

import { motion } from "framer-motion";
import { Card } from "@heroui/react";
import { FaLaptopCode, FaRobot, FaGamepad, FaBrain } from "react-icons/fa";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const interests = [
    {
      icon: <FaLaptopCode />,
      title: "Full Stack",
      desc: "MERN Architecture",
      color: "bg-[#FFB6A6]",
    },
    {
      icon: <FaBrain />,
      title: "Machine Learning",
      desc: "Computer Vision",
      color: "bg-[#9BCEC1]",
    },
    {
      icon: <FaRobot />,
      title: "Hardware",
      desc: "PC Builds & Robotics",
      color: "bg-[#FFEBD3]",
    },
    {
      icon: <FaGamepad />,
      title: "Gaming",
      desc: "Competitive",
      color: "bg-[#75c0eb]/90",
    },
  ];

  return (
    <section
      id="about"
      className="py-5 px-6 max-w-7xl mx-auto overflow-hidden "
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-col lg:flex-row gap-16 items-center"
      >
        {/* Left Side: The Narrative */}
        <div className="flex-1 space-y-7 pb-10">
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4 mb-4"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold pb-5 text-slate-800">
              About <span className="text-[#FFBE91]">Me</span>
            </h2>
            <div className="h-1 flex-1 bg-linear-to-r from-[#FFDDB0] to-transparent rounded-full"></div>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-600 leading-relaxed"
          >
            My programming journey started with a simple curiosity about how
            things work behind the scenes. Today, based in Dhaka, that curiosity
            has grown into a specialization in the MERN stack. I thrive on
            building robust applications, tackling complex backend logic, and
            designing intuitive user interfaces.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-600 leading-relaxed"
          >
            Beyond traditional web development, I have a strong research
            interest in machine learning. I am particularly fascinated by
            computer vision applications for medical diagnostics, such as
            retinal image analysis, to help solve real-world healthcare
            challenges.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-600 leading-relaxed"
          >
            When I am not writing code, I am a massive hardware enthusiast. You
            will often find me researching the latest PC components, optimizing
            cooling setups, or building physical robotics projects with
            microcontrollers like ESP32 and Arduino. To unwind, I love jumping
            into competitive and open-world gaming.
          </motion.p>
        </div>

        {/* Right Side: Visual Interest Cards using new color palette */}
        <motion.div
          variants={itemVariants}
          className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {interests.map((interest, index) => (
            <Card
              key={index}
              className={`border-none ${interest.color} transition-all duration-300 hover:-translate-y-1 shadow-sm`}
            >
              <Card.Header className="flex flex-row items-center gap-4 p-4 pb-2 text-left">
                <div className="p-3 bg-white/50 rounded-xl text-slate-800 text-2xl shadow-sm shrink-0">
                  {interest.icon}
                </div>
                <div className="flex flex-col items-start overflow-hidden">
                  <Card.Title className="font-bold text-slate-900 text-base mb-1 truncate w-full">
                    {interest.title}
                  </Card.Title>
                  <Card.Description className="text-sm text-slate-800/80 font-semibold truncate w-full">
                    {interest.desc}
                  </Card.Description>
                </div>
              </Card.Header>
              <Card.Content className="pt-0" />
            </Card>
          ))}

          {/* A spanning card for a fun quote or extra detail */}
          <Card className="sm:col-span-2 border-none bg-white/60 backdrop-blur-sm shadow-sm">
            <Card.Header className="flex justify-center p-5 pb-2">
              <Card.Title className="italic text-slate-700 font-medium text-center">
                &quot;Bridging the gap between software logic and hardware
                execution.&quot;
              </Card.Title>
              <Card.Description className="hidden" />
            </Card.Header>
            <Card.Content className="pt-0" />
          </Card>
        </motion.div>
      </motion.div>
    </section>
  );
}
