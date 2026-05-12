'use client'

import { useState } from 'react'

type GalleryItem = { src: string; caption?: string }

type DeckItem =
  | { kind: 'video'; src: string; embed: string | null; thumb: string; caption: string }
  | { kind: 'image'; src: string; caption: string }

function getYouTubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/)
  return m ? m[1] : null
}

function getVimeoId(url: string): string | null {
  const m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  return m ? m[1] : null
}

function buildVideoItem(url: string): DeckItem {
  const ytId = getYouTubeId(url)
  if (ytId) {
    return {
      kind: 'video',
      src: url,
      embed: `https://www.youtube.com/embed/${ytId}?rel=0&modestbranding=1&playsinline=1`,
      thumb: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
      caption: 'Demo · YouTube',
    }
  }
  const vimeoId = getVimeoId(url)
  if (vimeoId) {
    return {
      kind: 'video',
      src: url,
      embed: `https://player.vimeo.com/video/${vimeoId}`,
      thumb: '',
      caption: 'Demo · Vimeo',
    }
  }
  return { kind: 'video', src: url, embed: null, thumb: '', caption: 'Demo' }
}

export default function MediaViewer({
  videoUrl,
  gallery = [],
  featuredImage,
  title,
}: {
  videoUrl?: string
  gallery?: GalleryItem[]
  featuredImage?: string
  title: string
}) {
  const [activeIdx, setActiveIdx] = useState(0)

  const imageSources: GalleryItem[] =
    gallery.length > 0
      ? gallery
      : featuredImage
        ? [{ src: featuredImage }]
        : []

  const items: DeckItem[] = [
    ...(videoUrl ? [buildVideoItem(videoUrl)] : []),
    ...imageSources.map<DeckItem>(g => ({
      kind: 'image',
      src: g.src,
      caption: g.caption ?? '',
    })),
  ]

  if (items.length === 0) {
    return (
      <div className="media-viewer empty">
        <span className="media-empty-mark">&gt;</span>
        <span>[NO MEDIA — ARCHIVE PENDING INGEST]</span>
      </div>
    )
  }

  const active = items[Math.min(activeIdx, items.length - 1)]

  return (
    <div className="media-viewer">
      <div className="media-stage">
        {active.kind === 'video' && active.embed ? (
          <iframe
            src={active.embed}
            title={`${title} demo`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : active.kind === 'video' ? (
          <video src={active.src} controls playsInline>
            Your browser does not support video.
          </video>
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={active.src} alt={active.caption || `${title} screenshot`} />
        )}
      </div>

      {items.length > 1 && (
        <>
          <div className="media-caption">
            <span className="media-caption-idx">
              {String(activeIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <span className="media-caption-text">{active.caption}</span>
          </div>
          <div className="media-thumbs" role="tablist">
            {items.map((item, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === activeIdx}
                className={`media-thumb${i === activeIdx ? ' active' : ''}${item.kind === 'video' ? ' is-video' : ''}`}
                onClick={() => setActiveIdx(i)}
                title={item.caption}
              >
                {item.kind === 'video' ? (
                  <>
                    {item.thumb && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={item.thumb} alt="demo thumbnail" loading="lazy" />
                    )}
                    <span className="media-thumb-play">▶</span>
                  </>
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={item.src} alt={item.caption || `frame ${i + 1}`} loading="lazy" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
