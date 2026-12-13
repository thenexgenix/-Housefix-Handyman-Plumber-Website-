import blog1 from '../assets/home/blog-1.jpg'
import blog2 from '../assets/home/blog-2.jpg'
import blog3 from '../assets/home/blog-3.jpg'
import blog4 from '../assets/home/blog-4.jpg'
import listImage1 from '../assets/pages/blog-sink-repair.jpg'
import listImage2 from '../assets/pages/blog-valve-wrench.jpg'
import listImage3 from '../assets/pages/blog-toolbox-fitting.jpg'
import listImage4 from '../assets/pages/blog-pipe-trap.jpg'

const excerpt = 'The Do’s and Don’ts of Fixing a Blocked Drain Lorem ipsum dolor sit amet consectetur'

const content = [
  'Lorem ipsum dolor sit amet consectetur. Pretium malesuada pulvinar sed feugiat sem est nisl pharetra. Facilisis ridiculus amet commodo aliquet a phasellus malesuada. Ac id quam mattis neque. Urna tellus ut maecenas interdum.',
  'Euismod egestas scelerisque. Dui tortor hendrerit netus pretium egestas. Nunc consectetur aliquam, pellentesque proin vulputate. Urna, lectus a ultrices risus cursus. Risus vitae a sagittis ullamcorper amet ac.',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
]

export const listExcerpt =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Egestas a mollis eu adipiscing accumsan laoreet faucibus. Eget egestas tempus ornare nulla. Facilisi tincidunt ac tincidunt mauris. Eget pellentesque mi habitant nibh. Nunc mauris urna iaculis sem non nulla risus scelerisque. Pellentesque faucibus mi quis euismod et, suscipit magna nulla nibh. Ultricies eu suscipit eget dui massa faucibus. Dignissim sem at proin sed...'

export const blogCategories = ['Plumbing', 'Fixing Pipe', 'Installation', 'Repair']

const blog = [
  {
    id: 1,
    slug: 'fixing-a-blocked-drain',
    title: 'The Do’s and Don’ts of Fixing a Blocked Drain',
    image: blog1,
    listImage: listImage1,
    tag: 'Plumbing',
    date: 'January 4, 2022',
    author: 'Steven Grant',
    category: 'Tips & Tricks',
    excerpt,
    content,
  },
  {
    id: 2,
    slug: 'common-plumbing-problems',
    title: '8 Most Common Plumbing Problems',
    image: blog2,
    listImage: listImage2,
    tag: 'Fixing Pipe',
    date: 'January 4, 2022',
    author: 'Marc Spector',
    category: 'Tips & Tricks',
    excerpt,
    content,
  },
  {
    id: 3,
    slug: 'best-water-filters',
    title: 'The Best Water Filters Of Our Choice',
    image: blog3,
    listImage: listImage3,
    tag: 'Installation',
    date: 'January 4, 2022',
    author: 'Arthur Harrow',
    category: 'Tips & Tricks',
    excerpt,
    content,
  },
  {
    id: 4,
    slug: 'toilet-maintenance',
    title: 'General Maintenance For Your Toilet',
    image: blog4,
    listImage: listImage4,
    tag: 'Repair',
    date: 'January 4, 2022',
    author: 'Randall Spector',
    category: 'Tips & Tricks',
    excerpt,
    content,
  },
]

export default blog
