import Link from 'next/link'

// A single article body. The title is rendered as the page H1 by the hero.
const Article = ({ article }) => {
  return (
    <div className="articles-container">
      <div className="container">
        <div className="articles-item-container">
          <div className="content">
            {article.content}
            <p className="link-index"><Link href="/resources">back to all articles</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Article
