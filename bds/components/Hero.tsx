'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

interface HeroProps {
  agent: {
    name: string
    title: string
    bio: string
    image: string
  }
}

export default function Hero({ agent }: HeroProps) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#071827] pt-24">
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-background.jpg"
          alt=""
          fill
          sizes="100vw"
          preload
          className="scale-105 object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 backdrop-blur-md [mask-image:linear-gradient(to_bottom,transparent_0%,black_45%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_45%)]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071827]/90 via-[#071827]/75 to-[#071827]/60" />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="mb-4 font-semibold uppercase tracking-wider text-white/85">
              {agent.title}
            </h2>
            <h1 className="mb-6 text-4xl font-bold text-white lg:text-5xl">
              {agent.name}
            </h1>
            <p className="mx-auto mb-10 max-w-2xl whitespace-pre-line text-xl leading-relaxed text-white/90 lg:mx-0">
              {agent.bio}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link href="#projects">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-lg bg-white px-8 py-4 font-medium text-[#0F4C81] shadow-xl transition-colors hover:bg-blue-50"
                >
                  Xem dự án
                </motion.button>
              </Link>
              <Link href="#contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-lg border border-white/70 bg-white/10 px-8 py-4 font-medium text-white transition-all hover:bg-white/20"
                >
                  Nhận tư vấn miễn phí
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="flex-1 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-[220px] h-[300px] lg:w-[320px] lg:h-[440px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image
              src={agent.image}
              alt={agent.name}
              fill
              sizes="(min-width: 1024px) 320px, 220px"
              className="object-cover"
            />
          </motion.div>
          
          {/* Decorative elements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute -bottom-6 -right-6 hidden rounded-xl border border-white/20 bg-[#071827]/80 p-6 shadow-lg backdrop-blur-md lg:block"
          >
            <p className="text-2xl font-bold text-white">8+ Năm</p>
            <p className="text-sm text-white/75">Kinh nghiệm thực chiến</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
