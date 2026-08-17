import { motion } from 'framer-motion'
import { projects } from '../data/profile'

const featured = projects[0]

export default function FeaturedProject() {
  return (
    <section id="work" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="grid md:grid-cols-2 gap-12 md:gap-16 items-center"
        >
          <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-lg">
            <img
              src={featured.image}
              alt={featured.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="text-[10px] tracking-[0.15em] uppercase text-white/80">
                {featured.period}
              </span>
            </div>
          </div>

          <div>
            <span className="text-xs tracking-[0.2em] uppercase opacity-50 mb-4 block">
              Featured Project
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium leading-tight mb-2 text-accent-blue dark:text-accent-cyan">
              {featured.title}
            </h2>
            <p className="text-sm opacity-50 mb-6">{featured.category}</p>
            <p className="text-sm md:text-base leading-relaxed opacity-70 mb-8 max-w-md">
              {featured.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {featured.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] tracking-wider uppercase px-3 py-1 border border-current/15 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
