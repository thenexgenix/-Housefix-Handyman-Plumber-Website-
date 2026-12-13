import { Link } from 'react-router-dom'
import calendarIcon from '../../assets/icons/calendar.svg'
import arrowIcon from '../../assets/icons/arrow-up-right-blue.svg'
import './BlogCard.css'

function BlogCard({ post }) {
  const link = `/blog/${post.slug}`

  return (
    <article className="blog-card">
      <Link to={link} className="blog-card-img">
        <img src={post.image} alt={post.title} />
        <span className="blog-tag">{post.category}</span>
      </Link>
      <div className="blog-card-body">
        <h3>
          <Link to={link}>{post.title}</Link>
        </h3>
        <p className="blog-date">
          <img src={calendarIcon} alt="" width="14" height="14" />
          {post.date}
        </p>
        <p className="blog-excerpt">{post.excerpt}</p>
        <Link to={link} className="read-more">
          Read More <img src={arrowIcon} alt="" width="14" height="14" />
        </Link>
      </div>
    </article>
  )
}

export default BlogCard
