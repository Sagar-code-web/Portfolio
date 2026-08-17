import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import HeroShapes3D from './HeroShapes3D'

interface HeroProps {
  isDark: boolean
}

export default function Hero({ isDark }: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 pb-16 px-4">
      <div
        className={`absolute inset-0 flex items-center justify-center pointer-events-none select-none z-[1] ${
          isDark ? 'opacity-20' : 'opacity-100'
        }`}
      >
        <h1
          aria-hidden
          className={`font-black leading-[0.85] tracking-[-0.04em] text-center uppercase ${
            isDark ? 'text-white' : 'text-black'
          }`}
          style={{ fontSize: 'clamp(4rem, 16vw, 13rem)' }}
        >
          <span className="block">Sagar</span>
          <span className="block">Borkar</span>
        </h1>
      </div>

      <HeroShapes3D />

      <div className="relative z-10 flex flex-col items-center text-center max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-5"
        >
          <p className={`text-lg md:text-xl ${isDark ? 'text-white/90' : 'text-black/90'}`}>
            Hi, I'm{' '}
            <span className="font-serif italic font-bold text-2xl md:text-3xl">Sagar!</span>
          </p>
          <p className={`text-sm mt-1 ${isDark ? 'text-white/50' : 'text-black/45'}`}>
            {profile.title}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="relative mb-6"
        >
          <div className="w-52 h-60 md:w-56 md:h-64 rounded-[2rem] bg-[#6B7FD7] shadow-[0_24px_60px_rgba(107,127,215,0.35)] overflow-hidden">
            <img
              src={profile.photo}
              alt={`${profile.name} profile`}
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#6B7FD7]/20 via-transparent to-[#8B9AE8]/10 pointer-events-none" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center gap-2 mb-6"
        >
          <div className="flex -space-x-2">
            {['#FF8C42', '#C4B5FD', '#5EEAD4'].map((color) => (
              <div
                key={color}
                className="w-7 h-7 rounded-full border-2 border-cream dark:border-navy"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <span className={`text-xs font-medium ${isDark ? 'text-white/60' : 'text-black/55'}`}>
            3+ Projects Built
          </span>
        </motion.div>

        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className={`inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-semibold border-2 transition-colors duration-300 ${
            isDark
              ? 'bg-white/10 border-white/30 text-white hover:bg-white/20'
              : 'bg-white border-[#C7D2FE] text-black hover:border-[#6B7FD7] shadow-sm'
          }`}
        >
          Let's Work Together!
        </motion.a>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className={`flex flex-col items-center gap-2 ${isDark ? 'opacity-30' : 'opacity-35'}`}>
          <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-px h-8 bg-current"
          />
        </div>
      </motion.div>
    </section>
  )
}
