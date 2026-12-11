import { ArrowUp, Mail } from 'lucide-react'
import { GitHubIcon, InstagramIcon } from './Icons'
import { portfolioConfig } from '../data/portfolioConfig'

export default function Footer({ onBackToTop }) {
  const { footer, contact, identity } = portfolioConfig

  return (
    <footer className="border-t border-[#43555E]/12 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-3">
          <img
            src={identity.companyLogo}
            alt={identity.companyName}
            className="h-7 w-auto object-contain mix-blend-multiply"
          />
          <p className="text-xs font-semibold text-[#43555E]/80 sm:text-sm">{footer.copyright}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#43555E]/75 hover:text-[#43555E]"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-[#5E7D8B]" />
            GitHub
          </a>
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#43555E]/75 hover:text-[#43555E]"
          >
            <InstagramIcon className="h-3.5 w-3.5 text-[#5E7D8B]" />
            Instagram
          </a>
          <a
            href={`mailto:${contact.email}`}
            aria-label="Email"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#43555E]/75 hover:text-[#43555E]"
          >
            <Mail className="h-3.5 w-3.5 text-[#5E7D8B]" />
            Email
          </a>
          <button
            type="button"
            onClick={() => onBackToTop?.()}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-full border border-[#43555E]/18 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#43555E] transition-colors hover:border-[#5E7D8B]"
          >
            Top <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  )
}
