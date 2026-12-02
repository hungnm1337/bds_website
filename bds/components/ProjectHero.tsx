'use client'

import Image from 'next/image'
import { useState } from 'react'

interface ProjectHeroProps {
  imageUrl: string
  projectName: string
  address: string
}

export default function ProjectHero({
  imageUrl,
  projectName,
  address
}: ProjectHeroProps) {
  const [aspectRatio, setAspectRatio] = useState<number | null>(null)

  return (
    <div
      className="relative mt-20 w-full md:h-[calc(100svh-5rem)]"
      style={{ aspectRatio: aspectRatio ?? '4 / 3' }}
    >
      <Image
        src={imageUrl}
        alt={projectName}
        fill
        sizes="100vw"
        preload
        className="object-contain md:object-cover"
        onLoad={(event) => {
          const { naturalWidth, naturalHeight } = event.currentTarget
          if (naturalHeight > 0) setAspectRatio(naturalWidth / naturalHeight)
        }}
      />
      <div className="absolute inset-0 flex items-end bg-black/40">
        <div className="container mx-auto px-6 py-12 text-white">
          <h1 className="text-4xl font-bold lg:text-6xl">{projectName}</h1>
          <p className="mt-4 text-xl opacity-90">{address}</p>
        </div>
      </div>
    </div>
  )
}
