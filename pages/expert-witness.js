import Seo from '../components/Seo/Seo'
import RelatedServices from '../components/RelatedServices/RelatedServices'
import Hero from '../components/Hero/Hero'
import TwoColumnsWithImage from '../components/TwoColumnsWithImage/TwoColumnsWithImage'
import IconBox from '../components/IconBox/IconBox'
import OurMission from '../components/OurMission/OurMission'

import { heroContent } from '../content/ExpertWitness/heroContent.js'
import { expenditureAuditsContent } from '../content/ExpertWitness/expert-witness-services.js'
import { allocationAuditsContent } from '../content/ExpertWitness/mediation.js'
import { integrityAdvantageContent } from '../content/Training/integrityAdvantageContent.js'

const Services = () => {
  return (
    <>
      <Seo
        title="Expert Witness Reports, Mediation, and Dispute Resolution"
        path="/expert-witness"
        description="Independent expert witness reports, mediation and dispute resolution for oil and gas joint venture and accounting disputes, from Calgary, Alberta." />

      <Hero
        customImage
        containerClass="pt-[258px] md:pt-[505px] pb-[50px] md:pb-[85px] lg:py-[85px] bg-[#F6F6F6] bg-[length:auto_208px] md:bg-[length:auto_420px] lg:bg-cover bg-right-top lg:bg-left-bottom"
        contentClass="lg:max-w-[570px]"
        content={heroContent} />

      <TwoColumnsWithImage
        container
        containerClass="pb-0"
        columnContentClass="first"
        content={expenditureAuditsContent} />

      <TwoColumnsWithImage
        container
        imageOnRight
        containerClass="pt-0"
        content={allocationAuditsContent} />

<IconBox
        container
        iconOnLeft
        bgContainer="transparent linear-gradient(227deg, #2CAC16 0%, #0449A2 100%) 0% 0% no-repeat padding-box"
        containerClass="gap-[40px] lg:gap-[82px]"
        itemClass="w-full lg:w-[calc(32%-41px)]"
        content={integrityAdvantageContent} />
      <RelatedServices current="/expert-witness" />

      <OurMission />
   
    </>
  )
}

export default Services