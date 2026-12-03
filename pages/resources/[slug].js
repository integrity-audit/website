import Seo from '../../components/Seo/Seo'
import Hero from '../../components/Hero/Hero'
import Article from '../../components/Articles/Article'
import OurMission from '../../components/OurMission/OurMission'

import { articlesContent } from '../../content/Articles/articlesContent.js'
import { SITE_URL, SITE_NAME } from '../../lib/site'

// Article content is JSX, which cannot be passed through getStaticProps,
// so only the slug is passed and the article is looked up here.
const ArticlePage = ({ slug }) => {
  const article = articlesContent.find(item => item.slug === slug)
  const author = article.author ? article.author.split(',')[0] : ''

  const heroContent = {
    content:
      <>
        <h1 className="title">{article.title}</h1>
        {article.author !== '' && <p className="text-white">By {article.author}</p>}
      </>
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    url: `${SITE_URL}/resources/${article.slug}`,
    ...(author && { author: { '@type': 'Person', name: author } }),
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL }
  }

  return (
    <>
      <Seo
        title={article.title}
        description={article.description}
        path={`/resources/${article.slug}`}
        type="article"
        jsonLd={jsonLd} />

      <Hero content={heroContent} />

      <Article article={article} />

      <OurMission />
    </>
  )
}

export const getStaticPaths = async () => {
  return {
    paths: articlesContent.map(item => ({ params: { slug: item.slug } })),
    fallback: false
  }
}

export const getStaticProps = async ({ params }) => {
  return { props: { slug: params.slug } }
}

export default ArticlePage
