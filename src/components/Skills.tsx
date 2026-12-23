import { motion } from "framer-motion";
import { FiCode, FiDatabase, FiCloud, FiLayers } from "react-icons/fi";
import { skillCategories } from "../data/portfolio";

const categoryIcons = [FiCode, FiDatabase, FiCloud, FiLayers];

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-sm text-sky-400">02. Skills</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100">
            Technologies &amp; tools I work with
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[index] ?? FiCode;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition-colors hover:border-sky-400/50"
              >
                <div className="mb-4 inline-flex rounded-lg bg-sky-400/10 p-3 text-xl text-sky-400">
                  <Icon />
                </div>
                <h3 className="text-lg font-semibold text-zinc-100">
                  {category.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-sm text-zinc-400"
                    >
                      • {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
