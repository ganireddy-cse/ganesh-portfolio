import { motion } from "framer-motion";
import { profile } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-sm text-sky-400">01. About Me</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100">
            A little about my journey
          </h2>

          <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 leading-relaxed text-zinc-400">
            <p>{profile.about}</p>
            <p className="mt-4">
              I enjoy turning real-world problems into structured, data-driven
              software—whether that&apos;s building machine learning pipelines in
              Python, designing normalized PostgreSQL schemas, or learning how
              to deploy reliably with AWS fundamentals.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
