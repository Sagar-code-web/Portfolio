import { profile } from '../data/profile'
import GitHubIcon from './GitHubIcon'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer>
      <div className="bg-accent-red text-white py-8 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">
              <span className="font-serif text-sm font-semibold">S</span>
            </div>
            <span className="text-xs tracking-[0.15em] uppercase opacity-80">
              {profile.name}
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="opacity-70 hover:opacity-100 transition-opacity"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] tracking-[0.15em] uppercase opacity-70 hover:opacity-100 transition-opacity"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="text-[10px] tracking-[0.15em] uppercase opacity-70 hover:opacity-100 transition-opacity"
            >
              Email
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
              className="text-[10px] tracking-[0.15em] uppercase opacity-70 hover:opacity-100 transition-opacity"
            >
              Phone
            </a>
          </div>

          <span className="text-[10px] tracking-wider opacity-60">
            © {currentYear} Sagar R. Borkar
          </span>
        </div>
      </div>
    </footer>
  )
}
