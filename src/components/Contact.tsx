"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, Input, TextArea, Button, Link } from "@heroui/react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaPaperPlane,
} from "react-icons/fa";
import toast from "react-hot-toast";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  // Simulated form submission
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate an API call delay
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Message sent successfully! I will get back to you soon.", {
        style: {
          border: "1px solid #FFBE91",
          padding: "16px",
          color: "#1e293b",
          backgroundColor: "#FFFCE1",
        },
        iconTheme: {
          primary: "#FFBE91",
          secondary: "#FFFCE1",
        },
      });
      // Reset form
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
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
            Get In <span className="text-[#FFBE91]">Touch</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Have a project in mind, a question, or just want to say hi? I&apos;d
            love to hear from you.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left Column: Contact Info Cards */}
          <motion.div
            variants={itemVariants}
            className="w-full lg:w-1/3 space-y-6"
          >
            <Card className="border-none shadow-sm bg-white/60 p-6 flex flex-row items-center gap-4 hover:-translate-y-1 transition-transform cursor-pointer group">
              <div className="p-4 bg-[#FFB6A6]/30 text-slate-700 rounded-2xl group-hover:bg-[#FFB6A6]/50 transition-colors">
                <FaEnvelope className="text-2xl" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">
                  Email
                </h3>
                <Link
                  href="mailto:zobaer.zisan@gmail.com"
                  className="text-lg font-bold text-slate-800"
                >
                  zobaer.zisan@gmail.com
                </Link>
              </div>
            </Card>

            <Card className="border-none shadow-sm bg-white/60 p-6 flex flex-row items-center gap-4 hover:-translate-y-1 transition-transform cursor-pointer group">
              <div className="p-4 bg-[#9BCEC1]/30 text-slate-700 rounded-2xl group-hover:bg-[#9BCEC1]/50 transition-colors">
                <FaPhoneAlt className="text-2xl" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">
                  Phone
                </h3>
                <Link
                  href="tel:+8801739394811"
                  className="text-lg font-bold text-slate-800"
                >
                  +8801739394811
                </Link>
              </div>
            </Card>

            <Card className="border-none shadow-sm bg-white/60 p-6 flex flex-row items-center gap-4 hover:-translate-y-1 transition-transform cursor-pointer group">
              <div className="p-4 bg-[#67A2C5]/20 text-slate-700 rounded-2xl group-hover:bg-[#67A2C5]/40 transition-colors">
                <FaWhatsapp className="text-2xl" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">
                  WhatsApp
                </h3>
                <Link
                  href="https://wa.me/8801739394811"
                  target="_blank"
                  className="text-lg font-bold text-slate-800"
                >
                  +8801739394811
                </Link>
              </div>
            </Card>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div variants={itemVariants} className="w-full lg:w-2/3">
            <Card className="border-none shadow-md bg-white/60 backdrop-blur-sm p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-bold text-slate-700"
                    >
                      Your Name
                    </label>
                    <Input
                      id="name"
                      aria-label="Your Name"
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white hover:border-[#FFBE91] focus-within:border-[#FFBE91] shadow-sm transition-colors outline-none"
                      required
                    />
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-bold text-slate-700"
                    >
                      Your Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      aria-label="Your Email"
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white hover:border-[#9BCEC1] focus-within:border-[#9BCEC1] shadow-sm transition-colors outline-none"
                      required
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="subject"
                    className="text-sm font-bold text-slate-700"
                  >
                    Subject
                  </label>
                  <Input
                    id="subject"
                    aria-label="Subject"
                    placeholder="How can I help you?"
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white hover:border-[#67A2C5] focus-within:border-[#67A2C5] shadow-sm transition-colors outline-none"
                    required
                  />
                </div>

                {/* Message Textarea */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-bold text-slate-700"
                  >
                    Message
                  </label>
                  <TextArea
                    id="message"
                    aria-label="Message"
                    placeholder="Write your message here..."
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-white hover:border-[#FFBE91] focus-within:border-[#FFBE91] shadow-sm transition-colors outline-none min-h-30"
                    required
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto bg-[#FFBE91] text-white font-bold shadow-md hover:bg-[#FFB6A6] transition-colors mt-2"
                >
                  {isSubmitting ? (
                    <>
                      Sending... <FaPaperPlane />{" "}
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
