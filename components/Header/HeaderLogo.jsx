import Link from 'next/link'
import Image from 'next/image'
import imgLogo from '../../public/Integrity-Logo-New.svg'

const HeaderLogo = () => {
  return (
    <Link href="/" className="logo">
      <Image
        src={imgLogo}
        alt={process.env.NEXT_PUBLIC_SITE_NAME}
        width={600} />
    </Link>
  )
}

export default HeaderLogo