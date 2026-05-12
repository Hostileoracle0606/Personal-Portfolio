import { posts } from '@/lib/blog'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import '@/styles/blog.css'

export function generateStaticParams() {
  return posts.map(p => ({ slug: p.slug }))
}

function renderContent(content: string) {
  return content.split('\n\n').map((block, i) => {
    if (block.startsWith('## ')) {
      return (
        <h2 key={i} className="post-h2">
          {block.slice(3)}
        </h2>
      )
    }
    if (block.startsWith('# ')) {
      return null
    }
    return (
      <p key={i} className="post-p">
        {block}
      </p>
    )
  })
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = posts.find(p => p.slug === slug)
  if (!post) notFound()

  return (
    <main className="post-detail">
      <Link href="/blog" className="post-detail-back">
        ← BACK TO BLOG
      </Link>
      <article className="post-detail-article">
        <header className="post-detail-header">
          <span className="meta">
            {post.date}
            {post.readTime ? ` · ${post.readTime}min read` : ''}
          </span>
          <h1 className="post-detail-title">{post.title}</h1>
          <p className="post-detail-excerpt">{post.excerpt}</p>
        </header>
        {post.content && <div className="post-detail-body">{renderContent(post.content)}</div>}
        <div className="post-detail-tags">
          {post.tags.map(tag => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </article>
    </main>
  )
}
