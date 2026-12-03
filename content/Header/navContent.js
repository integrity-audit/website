import { FaPhoneAlt } from 'react-icons/fa'

export const navContent = [
  {
    title: 'Services',
    link: '/#joint-venture-audit-services',
    extLink: false,
    customColor: false
  },
  {
    title: 'About',
    link: '/about-us',
    extLink: false,
    customColor: false
  },
  {
    title: 'Resources',
    link: '/resources',
    extLink: false,
    customColor: false
  },
  {
    title: 'Contact',
    link: '#contact-us',
    extLink: false,
    customColor: false
  },
  {
    title: <><FaPhoneAlt /> (587) 575-1475</>,
    link: 'tel:5875751475',
    linkClass: 'flex justify-center items-center',
    extLink: true,
    customColor: true
  }
]