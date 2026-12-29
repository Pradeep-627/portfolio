import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Download,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 lg:py-28 border-t border-[#8EB69B]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="06"
          eyebrow="Get In Touch"
          title="Let's build something impactful."
          subtitle="Open to entry-level software engineering, AI/ML, and cloud internships or full-time opportunities."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-4 p-5 rounded-2xl glass-card hover:border-[#8EB69B]/45 transition-all group"
            >
              <div className="p-3 rounded-xl bg-[#235347] text-[#DAF1DE] group-hover:bg-[#DAF1DE] group-hover:text-[#051F20] transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#8EB69B]">
                  Email
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#DAF1DE] mt-0.5 break-all sm:break-normal">
                  {PROFILE.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${PROFILE.phone}`}
              className="flex items-center gap-4 p-5 rounded-2xl glass-card hover:border-[#8EB69B]/45 transition-all group"
            >
              <div className="p-3 rounded-xl bg-[#235347] text-[#DAF1DE] group-hover:bg-[#DAF1DE] group-hover:text-[#051F20] transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#8EB69B]">
                  Phone
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#DAF1DE] mt-0.5">
                  {PROFILE.formattedPhone}
                </p>
              </div>
            </a>

            <div className="p-5 rounded-2xl glass-card space-y-4">
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#8EB69B]">
                Social & Resume
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#163832] border border-[#8EB69B]/25 text-xs font-grotesk font-semibold text-[#DAF1DE] hover:bg-[#235347] transition-colors"
                >
                  LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#163832] border border-[#8EB69B]/25 text-xs font-grotesk font-semibold text-[#DAF1DE] hover:bg-[#235347] transition-colors"
                >
                  GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.resumePath}
                  download="Pradeep_Che_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#DAF1DE] text-[#051F20] text-xs font-grotesk font-semibold hover:bg-[#8EB69B] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>

          {/* Interactive Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-3xl glass-card space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#8EB69B] mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter or Hiring Manager"
                  className="w-full px-4 py-3 rounded-xl bg-[#051F20]/65 border border-[#8EB69B]/25 text-sm text-[#DAF1DE] placeholder:text-[#8EB69B]/45 focus:outline-none focus:border-[#DAF1DE] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#8EB69B] mb-2"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#051F20]/65 border border-[#8EB69B]/25 text-sm text-[#DAF1DE] placeholder:text-[#8EB69B]/45 focus:outline-none focus:border-[#DAF1DE] transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#8EB69B] mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, internship, or project..."
                className="w-full px-4 py-3 rounded-xl bg-[#051F20]/65 border border-[#8EB69B]/25 text-sm text-[#DAF1DE] placeholder:text-[#8EB69B]/45 focus:outline-none focus:border-[#DAF1DE] transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DAF1DE] text-[#051F20] text-sm font-grotesk font-semibold hover:bg-[#8EB69B] transition-colors cursor-pointer shadow-sm"
              >
                {submitted ? (
                  <>
                    <Check className="w-4 h-4" />
                    Opening Email Client...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>

              <span className="text-xs text-[#8EB69B]">
                Directs to{' '}
                <span className="font-medium text-[#DAF1DE]">{PROFILE.email}</span>
              </span>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
