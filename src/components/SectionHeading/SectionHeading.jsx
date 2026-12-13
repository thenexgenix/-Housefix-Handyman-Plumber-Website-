import './SectionHeading.css'

function SectionHeading({ label, title, align = 'center' }) {
  return (
    <div className={align === 'left' ? 'section-heading left' : 'section-heading'}>
      <p className="section-label">
        {label}
        <span className="line-arrow"></span>
      </p>
      <h2 className="section-title">{title}</h2>
    </div>
  )
}

export default SectionHeading
