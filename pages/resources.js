import Seo from '../components/Seo/Seo'
import Hero from '../components/Hero/Hero'
import OneColumn from '../components/OneColumn/OneColumn'
import Articles from '../components/Articles/Articles'
import OurMission from '../components/OurMission/OurMission'

import { heroContent } from '../content/Resources/heroContent.js'
import { introContent } from '../content/Resources/introContent.js'

const Resources = () => {
  return (
    <>
      <Seo
        title="Joint Venture Accounting Resources"
        path="/resources"
        description="Articles on Canadian oil and gas joint venture accounting, including cash calls and the PASC 2011 Accounting Procedure, from the Integrity Audit team." />

      <Hero content={heroContent} />

      <OneColumn content={introContent} />

      <Articles />

      <OurMission />
    </>
  )
}

export default Resources