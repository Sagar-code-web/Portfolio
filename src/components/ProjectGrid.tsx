import { motion } from 'framer-motion'
import { projects } from '../data/profile'

export default function ProjectGrid() {
  const gridProjects = projects.slice(1)

  return (
    <section className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16"
        >
          <span className="text-xs tracking-[0.2em] uppercase opacity-50 mb-3 block">
            More Projects
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-medium">
            Academic & Web Projects
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          {gridProjects.map((project, index) => {
            const CardWrapper = project.url ? 'a' : 'div'
            const linkProps = project.url
              ? {
                  href: project.url,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                }
              : {}

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-sm"
              >
                <CardWrapper
                  {...linkProps}
                  className={`block ${project.url ? 'cursor-pointer' : ''}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

                    {project.url && (
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-[10px] tracking-[0.15em] uppercase bg-white/90 text-black px-3 py-1.5 rounded-full font-medium">
                          Visit Site →
                        </span>
                      </div>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-[10px] tracking-[0.15em] uppercase text-white/60 block mb-1">
                        {project.category} · {project.period}
                      </span>
                      <h3 className="font-serif text-xl md:text-2xl font-medium text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-xs text-white/70 line-clamp-2 max-w-sm">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </CardWrapper>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
