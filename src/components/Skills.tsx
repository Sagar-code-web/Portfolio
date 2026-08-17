import { motion } from 'framer-motion'
import { useState } from 'react'
import { skillCategories, technicalSkills } from '../data/profile'
import SkillWheel from './SkillWheel'

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="text-xs tracking-[0.2em] uppercase opacity-50 mb-3 block">
            Expertise
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-medium">Technical Skills</h2>
          <p className="text-sm opacity-50 mt-4 max-w-lg mx-auto">
            Skills orbiting in an interactive arc — AI, Java, Python, Spring & more
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <SkillWheel />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-10 lg:gap-12 mb-20"
        >
          {skillCategories.map((skill, index) => (
            <div
              key={skill.title}
              className="relative flex flex-col items-center"
              onMouseEnter={() => setActiveIndex(index)}
            >
              {activeIndex === index && (
                <motion.div
                  layoutId="skillHighlight"
                  className="absolute -inset-x-6 -top-8 -bottom-8 rounded-sm border border-current/10 bg-cream-dark dark:bg-white/5 shadow-lg dark:shadow-none"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}

              <div className="relative z-10 flex flex-col items-center gap-3 cursor-default">
                <div
                  className={`w-14 h-14 rounded-full border-2 flex items-center justify-center text-xl transition-colors duration-300 ${
                    activeIndex === index
                      ? 'border-accent-red text-accent-red'
                      : 'border-current/20'
                  }`}
                >
                  {skill.icon}
                </div>
                <span className="text-xs tracking-[0.15em] uppercase font-medium">
                  {skill.title}
                </span>
                {activeIndex === index && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="text-[11px] opacity-50 text-center max-w-[140px]"
                  >
                    {skill.description}
                  </motion.p>
                )}
              </div>
            </div>
          ))}
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {technicalSkills.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <h3 className="text-xs tracking-[0.15em] uppercase font-medium mb-3 opacity-50">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-[11px] px-3 py-1.5 border border-current/10 rounded-sm opacity-80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
