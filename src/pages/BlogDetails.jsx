import { useParams } from 'react-router-dom'
import PageBanner from '../components/PageBanner/PageBanner'
import Button from '../components/Button/Button'
import NotFound from './NotFound'
import blog from '../data/blog'
import bannerImg from '../assets/pages/banner-services.jpg'
import './Blog.css'

function BlogDetails() {
  const { slug } = useParams()
  const post = blog.find((item) => item.slug === slug)

  if (!post) {
    return <NotFound />
  }

  return (
    <>
      <PageBanner image={bannerImg} pageName="Blog" title="Blog Details" text={post.category} />
      <section className="post">
        <div className="container">
          <div className="post-inner">
            <div className="post-top">
              <img src={post.image} alt={post.title} className="post-img" />
              <div>
                <p className="post-meta">
                  <span>{post.date}</span>
                  <span>By {post.author}</span>
                  <span>{post.category}</span>
                </p>
                <h2 className="post-title">{post.title}</h2>
              </div>
            </div>
            <div className="post-content">
              {post.content.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>
            <Button to="/blog" className="post-back">
              Back to Blog
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

export default BlogDetails
