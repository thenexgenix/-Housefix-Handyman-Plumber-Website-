const navLinks = [
  {
    label: 'Home',
    path: '/',
    children: [
      { label: 'Services', path: '/services' },
      { label: 'Pricing', path: '/pricing' },
    ],
  },
  {
    label: 'Blog',
    path: '/blog',
    children: [{ label: 'All Posts', path: '/blog' }],
  },
  {
    label: 'Pages',
    children: [
      { label: 'About Us', path: '/about' },
      { label: 'Our Team', path: '/team' },
      { label: 'FAQ', path: '/faq' },
    ],
  },
  {
    label: 'Contact Us',
    path: '/contact',
    children: [{ label: 'Contact Us', path: '/contact' }],
  },
]

export default navLinks
