import Link from 'next/link'

import { services } from '../../lib/site'

// Links each service page to the other services so they are not reachable
// only from the home page grid.
const RelatedServices = ({ current }) => {
  const others = services.filter(service => service.path !== current)

  return (
    <div className="related-services-container">
      <div className="container">
        <h2>Our Other Services</h2>
        <ul>
          {others.map(service =>
            <li key={service.path}>
              <Link href={service.path}>{service.title}</Link>
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}

export default RelatedServices
