import { motion } from 'framer-motion'
import { education, certifications } from '../data/profile'

export default function Education() {
  return (
    <section id="education" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16 text-center"
        >
          <span className="text-xs tracking-[0.2em] uppercase opacity-50 mb-3 block">
            Background
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-medium">Education</h2>
        </motion.div>

        <div className="space-y-6 mb-16">
          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 py-6 border-b border-current/10"
            >
              <div>
                <h3 className="font-medium text-base md:text-lg">{item.degree}</h3>
                <p className="text-sm opacity-60 mt-1">
                  {item.institution}, {item.location}
                </p>
              </div>
              <span className="text-xs tracking-[0.15em] uppercase opacity-50">
                {item.period}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-xs tracking-[0.2em] uppercase opacity-50 mb-6 text-center">
            Certifications
          </h3>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
            {certifications.map((cert) => (
              <span
                key={cert}
                className="text-xs text-center px-5 py-3 border border-current/10 rounded-sm opacity-80"
              >
                {cert}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
