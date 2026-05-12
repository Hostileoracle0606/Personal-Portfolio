'use client'

import { useState } from 'react'

function getYouTubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/)
  return m ? m[1] : null
}

export default function ProjectThumb({
  videoUrl,
  featuredImage,
  alt,
  badge,
}: {
  videoUrl?: string
  featuredImage: string
  alt: string
  badge: string
}) {
  const [hover, setHover] = useState(false)
  const ytId = videoUrl ? getYouTubeId(videoUrl) : null

  const embedUrl = ytId
    ? `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${ytId}&modestbranding=1&playsinline=1&rel=0&iv_load_policy=3`
    : null

  return (
    <div
      className="project-thumb"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >

      {embedUrl && hover ? (
        <iframe
          className="project-thumb-iframe"
          src={embedUrl}
          title={`${alt} preview`}
          allow="autoplay; encrypted-media; picture-in-picture"
          loading="lazy"
        />
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={featuredImage} alt={alt} loading="lazy" />
      )}
    </div>
  )
}
