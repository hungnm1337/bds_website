'use client'

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform
} from 'framer-motion'
import { useEffect, useRef } from 'react'

const countFormatter = new Intl.NumberFormat('vi-VN')

interface Stat {
  label: string
  value: number
  suffix: string
}

interface StatsSectionProps {
  stats: Stat[]
}

function CountUp({ value, suffix }: Pick<Stat, 'value' | 'suffix'>) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.6 })
  const prefersReducedMotion = useReducedMotion()
  const count = useMotionValue(0)
  const formattedCount = useTransform(
    count,
    (latest) => `${countFormatter.format(Math.floor(latest))}${suffix}`
  )

  useEffect(() => {
    if (!isInView) return

    const controls = animate(count, value, {
      duration: prefersReducedMotion ? 0 : 1.8,
      ease: 'easeOut',
      onComplete: () => count.set(value)
    })

    return () => controls.stop()
  }, [count, isInView, prefersReducedMotion, value])

  return (
    <motion.span ref={ref} className="tabular-nums">
      {formattedCount}
    </motion.span>
  )
}

export default function StatsSection({ stats }: StatsSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 py-20 lg:py-24">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-full -translate-x-1/2 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="container relative mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#0F4C81]">
            Dấu ấn chuyên môn
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Đồng hành cùng những quyết định đầu tư vững chắc
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Kinh nghiệm thực tế và sự tin tưởng của khách hàng là nền tảng cho
            mỗi hành trình đầu tư bất động sản.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/10 sm:p-8"
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="h-1 w-10 rounded-full bg-amber-400 transition-all duration-300 group-hover:w-14" />
                <span className="text-xs font-semibold tracking-[0.18em] text-slate-400">
                  0{index + 1}
                </span>
              </div>
              <p className="text-3xl font-bold tracking-tight text-[#0F4C81] sm:text-4xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <h3 className="mt-3 text-sm font-semibold text-slate-600 sm:text-base">
                {stat.label}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
