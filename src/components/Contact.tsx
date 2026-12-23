import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin, FiSend, FiCheckCircle } from "react-icons/fi";
import { profile } from "../data/portfolio";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitted(false);

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError("Please fill in all fields before sending.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Client-side validation passed.
    // Connect this submit handler to Formspree, EmailJS, or your own backend to send real emails.
    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="font-mono text-sm text-sky-400">05. Contact</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100">
            Let&apos;s connect
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-400">
            I&apos;m actively looking for AI, machine learning, and software
            engineering internship opportunities. Feel free to reach out!
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 md:grid-cols-5">
          {/* Direct Links */}
          <div className="space-y-4 md:col-span-2">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-sm text-zinc-300 transition-colors hover:border-sky-400/50 hover:text-sky-400"
            >
              <FiMail className="shrink-0 text-lg text-sky-400" />
              <span className="truncate">{profile.email}</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-sm text-zinc-300 transition-colors hover:border-sky-400/50 hover:text-sky-400"
            >
              <FiLinkedin className="shrink-0 text-lg text-sky-400" />
              <span>LinkedIn Profile</span>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-sm text-zinc-300 transition-colors hover:border-sky-400/50 hover:text-sky-400"
            >
              <FiGithub className="shrink-0 text-lg text-sky-400" />
              <span>GitHub (@ganireddy-cse)</span>
            </a>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 md:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-sky-400"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-1.5 block text-xs font-medium text-zinc-300"
              >
                Subject
              </label>
              <input
                id="subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship opportunity / Collaboration"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-xs font-medium text-zinc-300"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="w-full resize-none rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-sky-400"
              />
            </div>

            {error && <p className="text-xs text-rose-400">{error}</p>}

            {submitted && (
              <p className="flex items-center gap-2 text-xs text-emerald-400">
                <FiCheckCircle className="shrink-0" />
                Form validated! Email delivery isn&apos;t connected yet—please
                use the email link on the left to reach me directly.
              </p>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-sky-300"
            >
              <FiSend />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
