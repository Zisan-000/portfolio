"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, Button, Link } from "@heroui/react";
import { FaArrowRight } from "react-icons/fa";
import Image from "next/image";

export default function AllProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Frontend", "Backend", "Full Stack", "Hardware"];

  // Full portfolio data derived from your CV
  const allProjects = [
    {
      id: "startup-forge",
      title: "Startup Forge",
      description:
        "A full-stack application built to showcase startups and opportunities with JWT authentication and Stripe payments.",
      image: "/startup.png",
      category: "Full Stack",
      tags: ["Next.js", "HeroUI", "MongoDB", "Stripe"],
      color: "bg-[#FFB6A6]",
    },
    {
      id: "civiceye",
      title: "CivicEye",
      description:
        "A comprehensive community reporting web platform built with an agile team to handle complex geospatial data.",
      image: "/civiceye.png",
      category: "Full Stack",
      tags: ["React", "Node.js", "Express", "MongoDB"],
      color: "bg-[#9BCEC1]",
    },
    {
      id: "library-app",
      title: "Library App",
      description:
        "Full-stack management system with secure Firebase authentication and dynamic UI state management.",
      image: "/library.png",
      category: "Full Stack",
      tags: ["React", "Firebase", "Node.js"],
      color: "bg-[#67A2C5]",
    },
    {
      id: "plant-care",
      title: "Plant Care",
      description:
        "A complete MERN stack botanical management platform demonstrating advanced database management techniques.",
      image: "/plant-care.png",
      category: "Full Stack",
      tags: ["MongoDB", "Express", "React", "Node.js"],
      color: "bg-[#FFB6A6]",
    },
    {
      id: "digitools",
      title: "Digitools",
      description:
        "Dynamic digital tools marketplace utilizing React for frontend architecture with functional shopping cart logic.",
      image: "/digitools.png",
      category: "Frontend",
      tags: ["React", "Netlify", "State Management"],
      color: "bg-[#9BCEC1]",
    },
    {
      id: "sentry-bot",
      title: "Sentry-Bot",
      description:
        "Autonomous robotics defense system integrating ultrasonic sensors, pan-tilt mechanisms, and projectile launchers.",
      image: "/sentry-bot.png",
      category: "Hardware",
      tags: ["Arduino", "Sensors", "Robotics"],
      color: "bg-[#FFEBD3]",
    },
  ];

  // Filter logic
  const filteredProjects =
    activeFilter === "All"
      ? allProjects
      : allProjects.filter((project) => project.category === activeFilter);

  return (
    <main className="min-h-screen bg-[#FFFCE1]">
      <section className="py-16 px-6 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center space-y-4 mb-12">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-slate-800"
          >
            My <span className="text-[#FFBE91]">Projects</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Explore my full collection of web applications, interfaces, and
            hardware projects.
          </motion.p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <Button
              key={filter}
              onPress={() => setActiveFilter(filter)}
              className={`font-semibold transition-all ${
                activeFilter === filter
                  ? "bg-[#67A2C5] text-white shadow-md scale-105"
                  : "bg-white text-slate-600 hover:bg-[#CFEBFF] border border-slate-200"
              }`}
            >
              {filter}
            </Button>
          ))}
        </div>

        {/* Projects Grid with Smooth Filtering Animation */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="flex h-full"
              >
                <Card className="flex flex-col h-full border-none shadow-md bg-white/60 backdrop-blur-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 w-full">
                  {/* Project Image */}
                  <Card.Header className="p-0 overflow-hidden relative group h-48 sm:h-56">
                    <div
                      className={`absolute inset-0 opacity-20 ${project.color} group-hover:opacity-0 transition-opacity z-10`}
                    ></div>
                    <div className="w-full h-full bg-slate-200 flex items-center justify-center">
                      <Image
                        width={400}
                        height={400}
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          e.currentTarget.parentElement!.innerHTML = `<span class="text-slate-400 font-medium">Image: ${project.image}</span>`;
                        }}
                      />
                    </div>
                  </Card.Header>

                  {/* Project Content */}
                  <Card.Content className="flex flex-col grow p-6">
                    <Card.Title className="font-bold text-xl text-slate-800 mb-2">
                      {project.title}
                    </Card.Title>
                    <Card.Description className="text-slate-600 text-sm mb-6 grow">
                      {project.description}
                    </Card.Description>

                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className={`text-xs font-semibold px-2.5 py-1 rounded-md ${project.color} bg-opacity-20 text-slate-700`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Card.Content>

                  {/* Details Button Only */}
                  <Card.Footer className="px-6 pb-6 pt-2 border-t border-slate-100/50 mt-4 flex justify-end">
                    <Link href={`/projects/${project.id}`}>
                      <Button
                        size="sm"
                        variant="danger-soft"
                        className="bg-slate-800 text-white hover:bg-slate-700 font-medium transition-colors w-full sm:w-auto"
                      >
                        Project Details
                        <FaArrowRight className="text-xs" />
                      </Button>
                    </Link>
                  </Card.Footer>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State if a filter somehow has no projects */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-slate-500 font-medium">
            No projects found in this category.
          </div>
        )}
      </section>
    </main>
  );
}
