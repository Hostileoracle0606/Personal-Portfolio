'use client'

import { useState } from 'react'
import Link from 'next/link'
import { posts } from '@/lib/blog'
import type { PostType } from '@/lib/types/blog'
import '@/styles/blog.css'

export default function BlogPage() {
  const [filter, setFilter] = useState<PostType | 'all'>('all')
  const filtered = filter === 'all' ? posts : posts.filter(p => p.type === filter)

  return (
    <main style={{ paddingTop: '5rem' }}>
      <div className="grid-12">
        <div className="blog-header">
          <span className="meta">01 // Writing</span>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 6vw, 6rem)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '-0.04em',
            lineHeight: 0.9,
            marginTop: '1rem',
          }}>
            Blog_
          </h1>
        </div>

        <div className="blog-filter" style={{ gridColumn: '2 / 12' }}>
          {(['all', 'note', 'log'] as const).map(type => (
            <button
              key={type}
              className={`filter-btn ${filter === type ? 'active' : ''}`}
              onClick={() => setFilter(type)}
            >
              {type === 'all' ? 'All' : type === 'note' ? 'Notes' : 'Project Logs'}
            </button>
          ))}
        </div>

        <div className="blog-feed">
          {filtered.map(post => (
            post.type === 'note' ? (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="post-note">
                <span className="meta">{post.date} · {post.readTime}min read</span>
                <h2 className="post-title">{post.title}</h2>
                <p className="post-excerpt">{post.excerpt}</p>
                <div className="post-tags">
                  {post.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>
              </Link>
            ) : (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="post-log">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  {post.status && (
                    <span className={`post-log-status ${post.status}`}>{post.status}</span>
                  )}
                  <span className="meta">{post.date}</span>
                </div>
                {post.iteration && (
                  <span className="post-iteration">v.{String(post.iteration).padStart(2, '0')}</span>
                )}
                <h2 className="post-title">{post.title}</h2>
                <p className="post-excerpt">{post.excerpt}</p>
                <div className="post-tags">
                  {post.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>
              </Link>
            )
          ))}
        </div>
      </div>
    </main>
  )
}
