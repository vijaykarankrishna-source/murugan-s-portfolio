import { useEffect, useState } from 'react'
import { ArrowUpRight, ExternalLink, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { GitHubIcon } from './Icons'
import { portfolioConfig } from '../data/portfolioConfig'

export default function Projects() {
  const shouldReduceMotion = useReducedMotion()
  const { projects } = portfolioConfig
  const [activeProject, setActiveProject] = useState(null)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null)
    }
    if (activeProject) {
      window.addEventListener('keydown', onKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [activeProject])

  return (
    <section id="projects" className="border-b border-[#43555E]/12 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5E7D8B]">
            {projects.label}
          </p>
          <h2 className="mt-4 font-serif text-4xl font-bold tracking-tight text-[#43555E] sm:text-6xl">
            {projects.title}
          </h2>
        </div>

        {/* Stacked Exhibition Rows */}
        <div className="mt-14 divide-y divide-[#43555E]/12 border-y border-[#43555E]/12">
          {projects.items.map((project, index) => (
            <motion.article
              key={project.number}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, filter: 'blur(8px)', y: 16 }
              }
              whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : Math.min(index * 0.03, 0.2),
              }}
              className="group relative transition-colors duration-300 hover:bg-[#F4F6F5]/45"
            >
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                aria-label={`Inspect ${project.title}`}
                className="grid w-full items-center gap-4 px-2 py-7 text-left sm:px-5 md:grid-cols-12 md:gap-6"
              >
                {/* Expanding Project Number */}
                <div className="flex items-center gap-4 md:col-span-2">
                  <span className="font-mono text-sm text-[#5E7D8B] transition-all duration-300 group-hover:scale-125 group-hover:text-[#43555E]">
                    {project.number}
                  </span>
                  <span className="h-px w-4 bg-[#43555E]/20 transition-all duration-300 group-hover:w-8 group-hover:bg-[#5E7D8B]" />
                </div>

                {/* Title + Hover Preview Detail */}
                <div className="md:col-span-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-serif text-3xl font-bold text-[#43555E] transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl">
                      {project.title}
                    </h3>
                    {project.status === 'LIVE' && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5E7D8B]/45 bg-[#F4F6F5]/80 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.16em] text-[#43555E]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#5E7D8B]" />
                        LIVE
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5E7D8B]">
                    {project.category}
                  </p>
                  <p className="mt-2 max-h-0 overflow-hidden text-xs leading-relaxed text-[#43555E]/75 opacity-0 transition-all duration-300 group-hover:max-h-16 group-hover:opacity-100">
                    {project.description}
                  </p>
                </div>

                {/* Animated Tags */}
                <ul className="flex flex-wrap gap-1.5 opacity-75 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 md:col-span-4">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[#43555E]/12 bg-[#F4F6F5]/55 px-2.5 py-1 font-mono text-[10px] text-[#43555E]/80"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {/* Arrow */}
                <div className="flex justify-start md:col-span-1 md:justify-end">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#43555E]/15 text-[#43555E] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#43555E] group-hover:bg-[#43555E] group-hover:text-[#F4F6F5]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Side-Panel Project Detail Drawer */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex justify-end bg-[#43555E]/35 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-project-title"
          >
            <motion.aside
              initial={shouldReduceMotion ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-[#43555E]/15 bg-[#DCE1E3] p-7 shadow-2xl sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#43555E]/12 pb-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#5E7D8B]">
                      {activeProject.number}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#43555E]/70">
                      {activeProject.category}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    aria-label="Close project details"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#43555E]/15 bg-[#F4F6F5]/70 text-[#43555E] transition-colors hover:bg-[#F4F6F5]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <h3
                    id="drawer-project-title"
                    className="font-serif text-4xl leading-tight text-[#43555E] sm:text-5xl"
                  >
                    {activeProject.title}
                  </h3>
                  {activeProject.status === 'LIVE' && (
                    <span className="rounded-full border border-[#5E7D8B]/50 bg-[#F4F6F5]/80 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#43555E]">
                      STATUS: LIVE
                    </span>
                  )}
                </div>

                <p className="mt-6 text-base leading-relaxed text-[#43555E]/80">
                  {activeProject.description}
                </p>

                <div className="mt-8 border-t border-[#43555E]/12 pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5E7D8B]">
                    Technologies
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {activeProject.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-[#43555E]/14 bg-[#F4F6F5]/75 px-3 py-1 font-mono text-xs text-[#43555E]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#43555E]/12 pt-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  {activeProject.githubUrl ? (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#43555E]/20 bg-[#F4F6F5]/80 px-4 py-2 text-xs font-medium text-[#43555E] hover:bg-[#F4F6F5]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  ) : (
                    <span className="rounded-full border border-[#43555E]/12 px-3.5 py-2 font-mono text-[11px] text-[#43555E]/60">
                      GitHub: Coming Soon
                    </span>
                  )}

                  {activeProject.status === 'LIVE' &&
                    (activeProject.liveUrl ? (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#43555E] px-4 py-2 text-xs font-medium text-[#F4F6F5]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    ) : (
                      <span className="rounded-full border border-[#5E7D8B]/40 bg-[#F4F6F5]/65 px-3.5 py-2 font-mono text-[11px] text-[#43555E]/75">
                        Live Link: Coming Soon
                      </span>
                    ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="font-mono text-xs uppercase tracking-[0.14em] text-[#5E7D8B] hover:text-[#43555E]"
                >
                  Close [ESC]
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
