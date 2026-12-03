/** @type {import('next').NextConfig} */
module.exports = {
  redirects() {
    return [
      // /services duplicated /auditing and was not linked anywhere.
      { source: '/services', destination: '/auditing', permanent: true },
      // Renamed to a hyphenated, more readable URL.
      { source: '/expertwitness', destination: '/expert-witness', permanent: true }
    ]
  }
}
