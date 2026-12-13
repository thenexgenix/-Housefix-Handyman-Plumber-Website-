import { Link } from 'react-router-dom'
import './PageBanner.css'

function PageBanner({ image, title, text, pageName, className = "" }) {
  return (
    <section
      className={`page-banner ${className}`.trim()}
      style={image ? { backgroundImage: `url(${image})` } : undefined}
    >
      <div className="container page-banner-content">
        <p className="breadcrumb">
          <Link to="/">Home</Link>
          <span> / </span>
          <span className="breadcrumb-current">{pageName}</span>
        </p>
        <h1 className="page-banner-title">{title}</h1>
        <p className="page-banner-text">{text}</p>
      </div>
    </section>
  )
}

export default PageBanner
