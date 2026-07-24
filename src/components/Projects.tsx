"use client";

import { motion } from "framer-motion";
import { Card, Button, Link } from "@heroui/react";
import { FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";
import Image from "next/image";

export default function Projects() {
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

  // Top 3 Projects for the Home Page
  const featuredProjects = [
    {
      id: "startup-forge",
      title: "Startup Forge",
      description:
        "A full-stack application built to showcase startups and opportunities with JWT authentication and Stripe payments.",
      image: "/startup.png", // Add your image to the public folder
      tags: ["Next.js", "HeroUI", "MongoDB", "Stripe"],
      color: "bg-[#FFB6A6]/50",
      live: "https://startup-client-alpha.vercel.app/",
    },
    {
      id: "civiceye",
      title: "CivicEye",
      description:
        "A comprehensive community reporting web platform built with an agile team to handle complex geospatial data.",
      image: "/civiceye.png", // Add your image to the public folder
      tags: ["React", "Node.js", "Express", "MongoDB"],
      color: "bg-[#9BCEC1]/50",
      live: "https://project-civiceye.netlify.app/",
    },
    {
      id: "library-app",
      title: "Library App",
      description:
        "Full-stack management system with secure Firebase authentication and dynamic UI state management.",
      image: "/library.png", // Add your image to the public folder
      tags: ["React", "Firebase", "Node.js", "Vercel"],
      color: "bg-[#67A2C5]/50",
      live: "https://library-7de84.web.app/",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
        className="space-y-12"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-800">
            Featured <span className="text-[#FFBE91]">Projects</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Here are a few of my favorite recent projects.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id || index}
              variants={itemVariants}
              className="flex h-full"
            >
              <Card className="flex flex-col h-full border-none shadow-md bg-white/60 backdrop-blur-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 w-full">
                {/* Project Image */}
                <Card.Header className="p-0 overflow-hidden relative group h-48 sm:h-56">
                  {/* Decorative color overlay that matches your palette */}
                  <div
                    className={`absolute inset-0 opacity-10 ${project.color} group-hover:opacity-0 transition-opacity z-10`}
                  ></div>

                  {/* Fallback gray background in case image hasn't loaded/doesn't exist yet */}
                  <div className="w-full h-full  flex items-center justify-center">
                    <Image
                      width={400}
                      height={400}
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        // Fallback text if image isn't found
                        e.currentTarget.style.display = "none";
                        e.currentTarget.parentElement!.innerHTML = `<span class="text-slate-400 font-medium">Image: ${project.image}</span>`;
                      }}
                    />
                  </div>
                </Card.Header>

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

                <Card.Footer className="px-6 pb-6 pt-0 border-t border-slate-100/50 mt-4 flex justify-between items-center">
                  {project.live && (
                    <div className="flex gap-3">
                      <Link
                        target="_blank"
                        href={project.live}
                        className="text-slate-500 hover:text-[#67A2C5] transition-colors"
                      >
                        <FaExternalLinkAlt className="text-lg" />
                      </Link>
                    </div>
                  )}

                  <Link href={`/projects/${project.id}`}>
                    <Button
                      size="sm"
                      variant="danger-soft"
                      className="bg-slate-800 text-white hover:bg-slate-700 font-medium transition-colors"
                    >
                      Details <FaArrowRight className="text-xs" />
                    </Button>
                  </Link>
                </Card.Footer>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* View All Projects Button */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center pt-8"
        >
          <Link href="/projects">
            <Button
              size="lg"
              className="bg-white border-2 border-[#FFBE91] text-slate-800 font-bold shadow-sm hover:bg-[#FFBE91] hover:text-white transition-all px-8"
            >
              View All Projects <FaArrowRight />
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
