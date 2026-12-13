import SectionHeading from '../SectionHeading/SectionHeading'
import BlogCard from '../BlogCard/BlogCard'
import Button from '../Button/Button'
import blog from '../../data/blog'
import arrowIcon from '../../assets/icons/arrow-up-right.svg'
import './Blog.css'

function Blog() {
  return (
    <section className="blog">
      <div className="container">
        <SectionHeading label="Our Blog" title="Emergency Tips & Tricks" align="left" />
        <p className="blog-intro">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus semper placerat metus.</p>

        <div className="blog-grid">
          {blog.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        <div className="blog-more">
          <Button to="/blog" className="blog-more-btn">
            See More Blogs <img src={arrowIcon} alt="" width="20" height="20" />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Blog
