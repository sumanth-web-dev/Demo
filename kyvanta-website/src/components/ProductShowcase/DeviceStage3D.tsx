import type { MouseEvent } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Layers, Sparkles } from 'lucide-react'
import type { ProductUserStory } from '../../data/products'

interface DeviceStage3DProps {
  story: ProductUserStory
  productName: string
  totalStories: number
  activeIndex: number
}

export function DeviceStage3D({
  story,
  productName,
  totalStories,
  activeIndex,
}: DeviceStage3DProps) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 22,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 180,
    damping: 22,
  })

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  function handleMouseLeave() {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center py-8 sm:py-12 px-4 rounded-2xl bg-gradient-to-br from-slate-100 via-slate-50 to-white border border-slate-200/80 overflow-hidden select-none"
      style={{ perspective: 1200 }}
    >
      {/* Subtle 3D grid & ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 45%, rgba(15, 23, 42, 0.08) 0%, transparent 65%)',
        }}
      />

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full max-w-[280px] sm:max-w-[300px]"
      >
        {/* Back depth card */}
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-[2.4rem] bg-slate-900/5 border border-slate-200/70 blur-[1px]"
          style={{ transform: 'translateZ(-36px)' }}
        />

        {/* Floating top-left architecture badge */}
        <motion.div
          key={`layer-${story.id}`}
          initial={{ opacity: 0, y: -8, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="hidden sm:flex items-center gap-1.5 absolute -left-10 top-10 z-30 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg text-xs font-medium text-slate-800 pointer-events-none"
          style={{ transform: 'translateZ(64px)' }}
        >
          <Layers className="w-3.5 h-3.5 text-slate-600" />
          <span>{story.layerTag}</span>
        </motion.div>

        {/* Floating bottom-right metric badge */}
        <motion.div
          key={`metric-${story.id}`}
          initial={{ opacity: 0, y: 8, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-1.5 absolute -right-2 sm:-right-10 bottom-12 z-30 px-3.5 py-2 rounded-xl bg-slate-900 text-white shadow-xl text-xs font-semibold tracking-tight pointer-events-none"
          style={{ transform: 'translateZ(72px)' }}
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>{story.metric}</span>
        </motion.div>

        {/* 3D Device Frame */}
        <div
          className="relative z-10 rounded-[2.2rem] bg-slate-950 p-2.5 shadow-[0_30px_60px_-15px_rgba(15,23,42,0.35)] border border-slate-800"
          style={{ transform: 'translateZ(0px)' }}
        >
          {/* Speaker / Camera notch */}
          <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-slate-800" />

          {/* Screen viewport with 3D story transition */}
          <div className="relative overflow-hidden rounded-[1.6rem] bg-slate-900 aspect-[9/19.5]">
            <AnimatePresence mode="wait">
              <motion.div
                key={story.id}
                initial={{ opacity: 0, rotateY: 16, scale: 0.95 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: -16, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full"
              >
                <img
                  src={story.screenshot}
                  alt={story.screenshotAlt}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </motion.div>
            </AnimatePresence>

            {/* Bottom caption bar inside screen */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent pt-8 pb-3 px-4">
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-200">
                <span>
                  {productName} · {story.screenshotLabel}
                </span>
                <span className="text-slate-400">
                  {activeIndex + 1}/{totalStories}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
