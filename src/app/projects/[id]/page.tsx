"use client";

import { use } from "react";
import { motion } from "framer-motion";
import { Button, Link, Card } from "@heroui/react";
import {
  FaArrowLeft,
  FaGithub,
  FaExternalLinkAlt,
  FaTools,
  FaLightbulb,
  FaExclamationTriangle,
} from "react-icons/fa";
import Image from "next/image";

// In a real application, you might fetch this from a database or a separate data.ts file.
// For this portfolio, we can store the detailed project data directly here.
const projectDetailsData = {
  "startup-forge": {
    title: "Startup Forge",
    description:
      "A comprehensive full-stack web application designed to connect startups with opportunities. It features robust authentication, seamless payment gateways, and a responsive modern UI.",
    image: "/startup.png",
    techStack: ["Next.js", "HeroUI", "MongoDB", "Stripe", "Better Auth", "JWT"],
    liveLink: "https://startup-client-alpha.vercel.app/",
    githubLink: "https://github.com/Zisan-000/startup-client",
    challenges:
      "Implementing secure JWT authentication alongside Stripe's payment gateway required careful state management and webhooks integration to ensure transactions were safely recorded in the MongoDB database without race conditions.",
    improvements:
      "I plan to build out a dedicated Admin Dashboard to track platform analytics, and integrate an AI-powered matching system to better recommend opportunities to startup founders.",
    color: "bg-[#FFB6A6]",
  },
  civiceye: {
    title: "CivicEye",
    description:
      "A community reporting web platform developed in an agile environment. It empowers users to report civic issues and utilizes a custom logic system to manage reports.",
    image: "/civiceye.png",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Geospatial Data"],
    liveLink: "https://project-civiceye.netlify.app/",
    githubLink: "https://github.com/Zisan-000/civiceye-client",
    challenges:
      "Handling complex geospatial data to detect duplicate reports within a specific radius was mathematically challenging. Additionally, designing the 'Trust Score' logic required balancing user engagement with spam prevention.",
    improvements:
      "Future updates will include a React Native mobile application version to allow users to take photos and report issues directly on the go using their phone's native GPS.",
    color: "bg-[#9BCEC1]",
  },
  "library-app": {
    title: "Library App",
    description:
      "A full-stack library management system featuring secure user sessions, book tracking, and administrative controls.",
    image: "/library.png",
    techStack: ["React", "Firebase Auth", "Node.js", "MongoDB", "Vercel"],
    liveLink: "https://library-7de84.web.app/",
    githubLink: "https://github.com/Zisan-000/library-app-client",
    challenges:
      "Managing dynamic UI states based on user authentication status required deep knowledge of React Hooks. Ensuring seamless deployment across both Firebase and Vercel simultaneously also presented initial configuration hurdles.",
    improvements:
      "I aim to integrate a recommendation engine that suggests books to users based on their checkout history, utilizing basic machine learning clustering algorithms.",
    color: "bg-[#67A2C5]",
  },
  "plant-care": {
    title: "Plant Care",
    description:
      "A botanical management platform that helps users track watering schedules, plant health, and environmental needs.",
    image: "/plant-care.png",
    techStack: ["MongoDB", "Express", "React", "Node.js", "Firebase"],
    liveLink: "https://your-plant-care-link.com",
    githubLink: "https://github.com/Zisan-000/plant-care-client",
    challenges:
      "Designing the database schema to handle varying schedules and plant species requirements required advanced MongoDB referencing and aggregation pipelines.",
    improvements:
      "Integrating a third-party botanical API to automatically pull care instructions when a user searches for a specific plant species.",
    color: "bg-[#FFB6A6]",
  },
  digitools: {
    title: "Digitools",
    description:
      "A dynamic digital tools marketplace with functional shopping cart logic and state management.",
    image: "/digitools.png",
    techStack: ["React", "Netlify", "State Management", "CSS"],
    liveLink: "https://your-digitools-link.com",
    githubLink: "https://github.com/Zisan-000/digitools-client",
    challenges:
      "Building a reliable shopping cart from scratch without external libraries tested my ability to manage complex global states and local storage persistence.",
    improvements:
      "Adding real user reviews, a rating system, and transitioning the global state management to Redux Toolkit for better scalability.",
    color: "bg-[#9BCEC1]",
  },
  "sentry-bot": {
    title: "Sentry-Bot",
    description:
      "An autonomous robotics defense system capable of tracking targets using ultrasonic and motion sensors.",
    image: "/sentry-bot.png",
    techStack: ["Arduino", "Ultrasonic Sensors", "Motion Sensors", "C++"],
    liveLink: "#",
    githubLink: "https://github.com/Zisan-000/sentry-bot-code",
    challenges:
      "Calibrating the pan-tilt mechanisms to respond accurately to the sensor data required precise mathematical adjustments to the Arduino servo libraries to prevent physical jitter.",
    improvements:
      "Upgrading the microcontroller to an ESP32 to allow for Wi-Fi capabilities, enabling remote monitoring and manual override via a web dashboard.",
    color: "bg-[#FFEBD3]",
  },
};

export default function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>; // Updated to expect a Promise
}) {
  // Unwrap the params promise using React's use() hook
  const resolvedParams = use(params);

  // Retrieve the specific project data based on the unwrapped URL parameter
  const project =
    projectDetailsData[resolvedParams.id as keyof typeof projectDetailsData];

  // If someone types an invalid project ID in the URL, show an error state
  if (!project) {
    return (
      <main className="min-h-screen bg-[#FFFCE1] flex flex-col items-center justify-center text-slate-800">
        <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
        <Link href="/projects">
          <Button className="bg-[#FFBE91] text-white font-semibold">
            Return to Projects
          </Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFFCE1]">
      <section className="py-12 px-6 max-w-5xl mx-auto">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            href="/projects"
            className="text-slate-600 hover:text-[#FFBE91] flex items-center gap-2 font-medium transition-colors"
          >
            <FaArrowLeft /> Back to all projects
          </Link>
        </motion.div>

        {/* Project Header & Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/60 backdrop-blur-sm rounded-3xl p-4 sm:p-8 shadow-sm border border-slate-100 mb-12"
        >
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2 overflow-hidden rounded-2xl relative h-64 sm:h-80 bg-slate-200">
              <div
                className={`absolute inset-0 opacity-20 ${project.color} z-10`}
              ></div>
              <Image
                width={400}
                height={400}
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.parentElement!.innerHTML = `<span class="text-slate-400 font-medium flex h-full items-center justify-center">Image: ${project.image}</span>`;
                }}
              />
            </div>

            <div className="w-full md:w-1/2 space-y-6">
              <h1 className="text-4xl font-extrabold text-slate-800">
                {project.title}
              </h1>
              <p className="text-lg text-slate-600">{project.description}</p>

              <div className="flex flex-wrap gap-4 pt-2">
                {project.liveLink !== "#" && (
                  <Link
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="bg-[#67A2C5] text-white font-bold shadow-sm">
                      Live Project
                      <FaExternalLinkAlt />
                    </Button>
                  </Link>
                )}
                <Link
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="ghost"
                    className="border-slate-300 text-slate-700 font-bold hover:bg-slate-100"
                  >
                    <FaGithub />
                    GitHub
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Detailed Information Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Tech Stack Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-1"
          >
            <Card className="h-full border-none shadow-sm bg-white/60 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`p-3 rounded-xl ${project.color} bg-opacity-30 text-slate-700`}
                >
                  <FaTools className="text-xl" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Tech Stack</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className={`px-3 py-1 text-sm font-semibold text-slate-700 rounded-lg ${project.color} bg-opacity-20 border border-white`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Challenges & Improvements Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 space-y-8"
          >
            {/* Challenges */}
            <Card className="border-none shadow-sm bg-white/60 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-[#FFB6A6]/30 text-slate-700">
                  <FaExclamationTriangle className="text-xl" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">
                  Challenges Faced
                </h3>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg">
                {project.challenges}
              </p>
            </Card>

            {/* Future Improvements */}
            <Card className="border-none shadow-sm bg-white/60 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-[#FFEBD3]/50 text-slate-700">
                  <FaLightbulb className="text-xl" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">
                  Future Plans
                </h3>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg">
                {project.improvements}
              </p>
            </Card>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
