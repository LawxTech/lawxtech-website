"use client";

import { motion } from "framer-motion";
import { staggerContainer, slideUp } from "@/lib/animations";

export default function MissionVision() {
  return (
    <section className="bg-surface py-12 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <motion.div
            variants={slideUp}
            className="bg-white rounded-2xl p-10 border border-border-brand relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-teal rounded-t-2xl" />
            <span className="text-teal text-xs font-semibold uppercase tracking-widest">
              Our Mission
            </span>
            <h2 className="mt-3 text-2xl font-bold text-navy tracking-tight">
              What We Set Out to Do
            </h2>
            <p className="mt-5 text-muted-brand leading-relaxed text-sm">
              At Law x Tech, our mission is to bridge the gap between law and
              technology through practical education, industry intelligence,
              strategic advisory, community building and innovation. We provide
              a dynamic platform where lawyers and law students can explore,
              learn, and thrive in the ever-evolving landscape of legal tech.
              Through insightful sessions, expert guidance, and collaborative networking, we
              empower our participants to embrace innovation, cultivate
              expertise, and pioneer positive change at the intersection of law
              and technology.
            </p>
          </motion.div>

          <motion.div
            variants={slideUp}
            className="bg-white rounded-2xl p-10 border border-border-brand relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-navy rounded-t-2xl" />
            <span className="text-navy text-xs font-semibold uppercase tracking-widest">
              Our Vision
            </span>
            <h2 className="mt-3 text-2xl font-bold text-navy tracking-tight">
              Where We Are Headed
            </h2>
            <p className="mt-5 text-muted-brand leading-relaxed text-sm">
              Our vision is to become Nigeria&apos;s leading legal technology
              ecosystem and a trusted gateway to the African legal technology
              market.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
