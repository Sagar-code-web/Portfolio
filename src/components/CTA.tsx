import { motion } from 'framer-motion'
import { profile } from '../data/profile'

export default function CTA() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-3xl md:text-5xl font-medium mb-4">
            Let's Work Together
          </h2>
          <p className="text-sm opacity-60 mb-10 max-w-md mx-auto">
            Seeking a Java Developer role to apply core programming and software development
            expertise. Open to full-time opportunities and collaborations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a
              href={`mailto:${profile.email}`}
              className="inline-block px-10 py-4 bg-accent-red text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-accent-red/90 transition-colors duration-300"
            >
              Email Me
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
              className="inline-block px-10 py-4 border border-current/20 text-xs tracking-[0.2em] uppercase font-medium hover:border-accent-red transition-colors duration-300"
            >
              {profile.phone}
            </a>
          </div>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.15em] uppercase opacity-50 hover:opacity-100 hover:text-accent-red transition-all"
          >
            linkedin.com/in/sagar-borkar-a2b256213
          </a>
        </motion.div>
      </div>
    </section>
  )
}
