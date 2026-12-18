import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Download,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Tag,
} from 'lucide-react'
import type { Product } from '../../data/products'
import { useGitHubRelease } from '../../hooks/useGitHubRelease'
import { DeviceStage3D } from './DeviceStage3D'

interface ProductShowcaseProps {
  product: Product
  index: number
}

export function ProductShowcase({ product, index }: ProductShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeStory = product.userStories[activeIndex] ?? product.userStories[0]
  const release = useGitHubRelease(
    product.githubRepo,
    product.fallbackDownloadUrl,
    product.releasesPageUrl,
    product.defaultVersion
  )

  const reverseLayout = index % 2 === 1

  return (
    <motion.section
      id={product.id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-10 shadow-[0_2px_24px_-6px_rgba(15,23,42,0.05)]"
    >
      {/* Top Product Header & Download / Git Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-8 border-b border-slate-100">
        <div className="flex items-start gap-4">
          {product.icon && (
            <img
              src={product.icon}
              alt={`${product.name} app icon`}
              className="w-14 h-14 rounded-2xl border border-slate-200 shadow-sm object-cover shrink-0"
            />
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                {product.category}
              </span>
              <span className="px-2.5 py-0.5 text-[11px] font-medium text-slate-700 bg-slate-100 rounded-full">
                {product.platform}
              </span>
              <span className="px-2.5 py-0.5 text-[11px] font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-full">
                {product.license}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full">
                <Tag className="w-3 h-3" />
                {release.tagName}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
              {product.name}
            </h2>
            <p className="mt-1 text-sm sm:text-base font-medium text-slate-500">
              {product.tagline}
            </p>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-2xl">
              {product.description}
            </p>
          </div>
        </div>

        {/* Download & GitHub CTAs */}
        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <a
            href={release.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors duration-200 shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>
              Download APK{release.fileSizeMb ? ` (${release.fileSizeMb})` : ''}
            </span>
          </a>

          <a
            href={product.gitUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-slate-300 hover:bg-slate-50 transition-colors duration-200"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="w-4 h-4 fill-current"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
            </svg>
            <span>View on GitHub</span>
          </a>

          <a
            href={release.releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
          >
            <span>Releases</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Interactive 3D Problem -> Solution User Story Grid */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* User Story Stepper */}
        <div
          className={`lg:col-span-7 space-y-3 ${reverseLayout ? 'lg:order-2' : 'lg:order-1'}`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Interactive User Stories · Problem to Solution
            </span>
            <span className="text-xs text-slate-400">
              Select a feature to inspect
            </span>
          </div>

          {product.userStories.map((story, idx) => {
            const isActive = idx === activeIndex
            return (
              <div
                key={story.id}
                className={`rounded-xl border transition-all duration-200 ${
                  isActive
                    ? 'border-slate-900/20 bg-slate-50/80 shadow-sm'
                    : 'border-slate-100 bg-white hover:border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-semibold shrink-0 transition-colors ${
                        isActive
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {story.step}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                        {story.role}
                      </p>
                      <h3 className="text-sm sm:text-base font-semibold text-slate-900 truncate">
                        {story.title}
                      </h3>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isActive ? 'rotate-90 text-slate-900' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-5 pb-5 pt-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-lg bg-white border border-amber-200/70 p-3.5">
                          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-700 mb-1.5">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>The Problem</span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {story.problem}
                          </p>
                        </div>

                        <div className="rounded-lg bg-white border border-emerald-200/70 p-3.5">
                          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>The Solution</span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {story.solution}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        {/* 3D Device Stage */}
        <div
          className={`lg:col-span-5 ${reverseLayout ? 'lg:order-1' : 'lg:order-2'}`}
        >
          <DeviceStage3D
            story={activeStory}
            productName={product.name}
            totalStories={product.userStories.length}
            activeIndex={activeIndex}
          />
        </div>
      </div>

      {/* Tech Stack Footer */}
      <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-400 mr-1">
            Architecture
          </span>
          {product.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-medium text-slate-600 bg-slate-50 rounded-md border border-slate-200/70"
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href={product.gitUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
        >
          {product.gitUrl}
        </a>
      </div>
    </motion.section>
  )
}
