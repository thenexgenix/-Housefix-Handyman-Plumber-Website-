import Button from '../components/Button/Button'
import './NotFound.css'

function NotFound() {
  return (
    <section className="not-found">
      <div className="container not-found-inner">
        <p className="not-found-code">404</p>
        <div className="not-found-content">
          <h1>Page not found</h1>
          <p>Opps! Looks like you didn’t land where you were suppose to.</p>
          <Button to="/" className="not-found-btn">
            Back to home
          </Button>
        </div>
      </div>
    </section>
  )
}

export default NotFound
