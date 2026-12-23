import { motion } from "framer-motion";
import { FiBookOpen, FiAward } from "react-icons/fi";
import { education, certifications } from "../data/portfolio";

export default function Education() {
  return (
    <section id="education" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-sm text-sky-400">04. Education</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100">
            Academic background &amp; certifications
          </h2>
        </motion.div>

        {/* Education Timeline */}
        <div className="mt-10 space-y-6 border-l border-zinc-800 pl-6">
          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6"
            >
              <span className="absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full bg-sky-400 ring-4 ring-zinc-950" />

              <div className="flex items-start gap-3">
                <FiBookOpen className="mt-1 shrink-0 text-xl text-sky-400" />
                <div>
                  <h3 className="text-lg font-semibold text-zinc-100">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-300">
                    {item.institution} • {item.location}
                  </p>
                  <p className="mt-1 font-mono text-xs text-sky-400">
                    {item.period}
                  </p>
                  <p className="mt-3 text-sm text-zinc-400">{item.details}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-12">
          <h3 className="text-lg font-semibold text-zinc-100">Certifications</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-start gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5"
              >
                <FiAward className="mt-0.5 shrink-0 text-xl text-sky-400" />
                <div>
                  <p className="font-medium text-zinc-100">{cert.name}</p>
                  <p className="mt-1 text-xs text-zinc-400">{cert.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
