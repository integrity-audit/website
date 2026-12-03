import Link from 'next/link'

import { FaBookOpen } from 'react-icons/fa'
import { articlesContent } from '../../content/Articles/articlesContent.js'

// Index of all articles. Each article has its own page at /resources/[slug].
const Articles = () => {
  return (
    <div id="index" className="articles-container">
      <div className="container">
        <div className="articles-index text-white">
          <h2 className='text-white'>Articles</h2>
          <ul>
            {articlesContent.map(item =>
              <li key={item.slug}>
                <Link href={`/resources/${item.slug}`}>
                  <FaBookOpen size="30" />
                  {item.title}
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Articles
