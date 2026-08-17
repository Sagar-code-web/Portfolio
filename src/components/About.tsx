import { motion } from 'framer-motion'
import { profile, competencies } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-xs tracking-[0.2em] uppercase opacity-50 mb-4 block">
            About
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-medium mb-8">
            Professional Summary
          </h2>
          <p className="text-sm md:text-base leading-relaxed opacity-70 max-w-2xl mx-auto mb-10">
            {profile.summary}
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {competencies.map((item) => (
              <span
                key={item}
                className="text-[11px] tracking-wide px-4 py-2 border border-current/10 rounded-full opacity-70"
              >
                {item}
              </span>
            ))}
          </div>

          <p className="text-xs opacity-50 tracking-wide">
            Languages: {profile.languages.join(' · ')}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
