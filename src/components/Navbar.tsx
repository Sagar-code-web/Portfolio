import { motion } from 'framer-motion'
import { useState } from 'react'
import { profile } from '../data/profile'
import GitHubIcon from './GitHubIcon'

interface NavbarProps {
  isDark: boolean
  onToggleTheme: () => void
}

const centerLinks = [
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [active, setActive] = useState('Skills')
  const [menuOpen, setMenuOpen] = useState(false)

  if (isDark) {
    return (
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-5"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <a
            href="#"
            className="bg-white text-black px-4 py-2.5 rounded-lg text-[11px] md:text-xs font-semibold tracking-[0.18em] uppercase whitespace-nowrap"
          >
            Sagar <span className="opacity-60 mx-1">♦</span> Borkar
          </a>

          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1 bg-white/10 rounded-xl p-1">
              {centerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActive(link.label)}
                  className={`px-4 py-2 rounded-full text-[11px] font-semibold tracking-[0.15em] uppercase transition-all duration-300 ${
                    active === link.label
                      ? 'bg-white text-black'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition-colors"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg bg-white/10 text-[11px] font-semibold tracking-[0.15em] uppercase text-white/80 hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>

          <button
            onClick={onToggleTheme}
            className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-sm"
            aria-label="Toggle theme"
          >
            ☀
          </button>
        </div>
      </motion.nav>
    )
  }

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-5"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 md:gap-6">
        <a
          href="#"
          className="bg-black text-white px-4 md:px-5 py-2.5 md:py-3 rounded-lg text-[10px] md:text-[11px] font-semibold tracking-[0.2em] uppercase whitespace-nowrap shrink-0"
        >
          Sagar <span className="opacity-70 mx-1.5">♦</span> Borkar
        </a>

        <div className="hidden lg:flex items-center gap-3 flex-1 justify-center">
          <div className="flex items-center gap-1 bg-nav-muted rounded-xl p-1.5">
            {centerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActive(link.label)}
                className={`px-5 py-2.5 rounded-full text-[11px] font-semibold tracking-[0.15em] uppercase transition-all duration-300 whitespace-nowrap ${
                  active === link.label
                    ? 'bg-black text-white shadow-sm'
                    : 'text-black/80 hover:text-black px-4'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="w-10 h-10 rounded-lg bg-nav-muted flex items-center justify-center text-black/70 hover:text-black transition-colors"
          >
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg bg-nav-muted text-[11px] font-semibold tracking-[0.15em] uppercase text-black/80 hover:text-black transition-colors"
          >
            LinkedIn
          </a>
          <button
            onClick={onToggleTheme}
            className="w-10 h-10 rounded-lg bg-nav-muted flex items-center justify-center text-sm text-black/60 hover:text-black transition-colors"
            aria-label="Toggle theme"
          >
            ☾
          </button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden px-4 py-2.5 rounded-lg bg-nav-muted text-[11px] font-semibold tracking-[0.15em] uppercase"
          aria-label="Toggle menu"
        >
          Menu
        </button>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden mt-3 mx-4 p-3 bg-nav-muted rounded-xl flex flex-col gap-1"
        >
          {centerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => {
                setActive(link.label)
                setMenuOpen(false)
              }}
              className={`px-4 py-3 rounded-lg text-[11px] font-semibold tracking-[0.15em] uppercase ${
                active === link.label ? 'bg-black text-white' : 'text-black/80'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-3 rounded-lg text-[11px] font-semibold tracking-[0.15em] uppercase text-black/80 flex items-center gap-2"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-3 rounded-lg text-[11px] font-semibold tracking-[0.15em] uppercase text-black/80"
          >
            LinkedIn
          </a>
        </motion.div>
      )}
    </motion.nav>
  )
}
