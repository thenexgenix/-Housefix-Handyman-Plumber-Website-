import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner/PageBanner'
import blog, { blogCategories, listExcerpt } from '../data/blog'
import calendarIcon from '../assets/icons/calendar.svg'
import './Blog.css'

const shareIcons = [
  {
    name: 'Facebook',
    path: 'M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.1v3h2.5V21h2.9z',
  },
  {
    name: 'LinkedIn',
    path: 'M7.2 9.5h2.7V18H7.2V9.5zm1.4-4.2a1.6 1.6 0 1 1 0 3.1 1.6 1.6 0 0 1 0-3.1zM11.6 9.5h2.6v1.2c.4-.7 1.3-1.4 2.6-1.4 2.8 0 3.3 1.8 3.3 4.2V18h-2.7v-4c0-1 0-2.2-1.3-2.2-1.4 0-1.6 1-1.6 2.1V18h-2.7V9.5z',
  },
  {
    name: 'Twitter',
    path: 'M19.5 7.6c-.5.2-1.1.4-1.7.5.6-.4 1.1-1 1.3-1.7-.6.3-1.2.6-1.9.7a2.9 2.9 0 0 0-5 2.7c-2.4-.1-4.6-1.3-6-3.1-.8 1.4-.4 3.1.9 4-.5 0-.9-.1-1.3-.4 0 1.4 1 2.7 2.3 3-.4.1-.9.1-1.3 0 .4 1.2 1.5 2 2.8 2-1.3 1-2.9 1.4-4.4 1.3 1.3.8 2.9 1.3 4.5 1.3 5.4 0 8.4-4.6 8.2-8.8.6-.4 1.1-.9 1.6-1.5z',
  },
  {
    name: 'Instagram',
    path: 'M12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8zm0 5.6a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4zm3.6-6.6a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6zM12 6c-1.6 0-1.8 0-2.5.1-2.2.1-3.3 1.2-3.4 3.4C6 10.2 6 10.4 6 12s0 1.8.1 2.5c.1 2.2 1.2 3.3 3.4 3.4.7.1.9.1 2.5.1s1.8 0 2.5-.1c2.2-.1 3.3-1.2 3.4-3.4.1-.7.1-.9.1-2.5s0-1.8-.1-2.5c-.1-2.2-1.2-3.3-3.4-3.4C13.8 6 13.6 6 12 6zm0 1.1c1.6 0 1.8 0 2.4.1 1.6.1 2.3.8 2.4 2.4.1.6.1.8.1 2.4s0 1.8-.1 2.4c-.1 1.6-.8 2.3-2.4 2.4-.6.1-.8.1-2.4.1s-1.8 0-2.4-.1c-1.6-.1-2.3-.8-2.4-2.4-.1-.6-.1-.8-.1-2.4s0-1.8.1-2.4c.1-1.6.8-2.3 2.4-2.4.6-.1.8-.1 2.4-.1z',
  },
]

function Blog() {
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState('')

  const posts = blog.filter((post) => {
    const matchesQuery = post.title.toLowerCase().includes(query.trim().toLowerCase())
    const matchesTag = !activeTag || post.tag === activeTag
    return matchesQuery && matchesTag
  })

  return (
    <>
      <PageBanner
        className="blog-banner"
        pageName="Blog"
        title="Blog Standard List"
        text="Exposing new ways to evolve our design language work drill down."
      />

      <section className="blog-page">
        <div className="container blog-layout">
          <div className="blog-list">
            {posts.length === 0 && <p className="blog-empty">No posts found.</p>}

            {posts.map((post) => (
              <article key={post.id} className="blog-post">
                <Link to={`/blog/${post.slug}`} className="blog-post-img">
                  <img src={post.listImage} alt={post.title} />
                </Link>

                <div className="blog-post-meta">
                  <span className="blog-post-date">
                    <img src={calendarIcon} alt="" width="16" height="16" />
                    {post.date}
                  </span>
                  <span className="meta-dot"></span>
                  <span>3 min read</span>
                  <span className="meta-dot"></span>
                  <span className="blog-pill">{post.tag}</span>
                </div>

                <h2 className="blog-post-title">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="blog-post-text">{listExcerpt}</p>

                <div className="blog-post-footer">
                  <Link to={`/blog/${post.slug}`} className="blog-read-more">
                    Read More
                  </Link>
                  <div className="blog-share">
                    <span>Share with:</span>
                    {shareIcons.map((icon) => (
                      <button key={icon.name} type="button" className="share-btn" aria-label={`Share on ${icon.name}`}>
                        <svg viewBox="3 3 18 18" width="22" height="22" aria-hidden="true">
                          <path d={icon.path} fill="currentColor" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            ))}

            <div className="blog-pagination">
              <button type="button" className="page-btn" aria-label="Previous page">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path d="M14.5 6.5 9 12l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
              <button type="button" className="page-btn active" aria-label="Next page">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path d="M9.5 6.5 15 12l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
            </div>
          </div>

          <aside className="blog-sidebar">
            <form className="blog-search" onSubmit={(event) => event.preventDefault()}>
              <label className="blog-search-field">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                <input
                  type="search"
                  placeholder="Look for blogs..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  aria-label="Search blogs"
                />
              </label>
              <button type="submit" className="blog-search-btn">
                Search
              </button>
            </form>

            <div className="sidebar-box">
              <div className="sidebar-head">
                <h3>Recent Posts</h3>
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <path
                    d="M11 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6M17.5 3.5l3 3L12 15l-4 1 1-4 8.5-8.5z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <ul className="recent-posts">
                {blog.map((post) => (
                  <li key={post.id}>
                    <Link to={`/blog/${post.slug}`} className="recent-post">
                      <img src={post.listImage} alt="" width="70" height="70" />
                      <div>
                        <p className="recent-post-title">Plumbing Installation</p>
                        <p className="recent-post-date">10 March, 2022</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sidebar-box sidebar-categories">
              <div className="sidebar-head">
                <h3>Categories</h3>
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <path
                    d="M3.5 12.6V4.5a1 1 0 0 1 1-1h8.1a1 1 0 0 1 .7.3l7.4 7.4a1 1 0 0 1 0 1.4l-8.1 8.1a1 1 0 0 1-1.4 0l-7.4-7.4a1 1 0 0 1-.3-.7z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    transform="rotate(90 12 12)"
                  />
                  <circle cx="15.5" cy="8.5" r="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
              <div className="category-pills">
                {blogCategories.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={tag === activeTag ? 'blog-pill active' : 'blog-pill'}
                    onClick={() => setActiveTag(tag === activeTag ? '' : tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

export default Blog
