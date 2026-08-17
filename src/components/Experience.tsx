import { motion } from 'framer-motion'
import { experience } from '../data/profile'

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16 text-center"
        >
          <span className="text-xs tracking-[0.2em] uppercase opacity-50 mb-3 block">
            Experience
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-medium">Internship</h2>
        </motion.div>

        {experience.map((job) => (
          <motion.div
            key={job.company}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border border-current/10 rounded-sm p-8 md:p-10"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
              <div>
                <h3 className="font-serif text-xl md:text-2xl font-medium">{job.role}</h3>
                <p className="text-sm opacity-60 mt-1">
                  {job.company} · {job.location}
                </p>
              </div>
              <span className="text-xs tracking-[0.15em] uppercase opacity-50 whitespace-nowrap">
                {job.duration}
              </span>
            </div>

            <ul className="space-y-3">
              {job.highlights.map((point) => (
                <li key={point} className="text-sm opacity-70 leading-relaxed flex gap-3">
                  <span className="text-accent-red mt-1.5 flex-shrink-0">●</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
