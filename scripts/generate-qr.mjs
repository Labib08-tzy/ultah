// Usage:  SITE_URL=https://your-site.vercel.app npm run qr
// Writes qr.png (and qr.svg) in the project root. Print it or put it on the card.
import QRCode from 'qrcode'

const url = process.env.SITE_URL || process.argv[2]
if (!url) {
  console.error('Give the deployed URL, e.g.  SITE_URL=https://her-gift.vercel.app npm run qr')
  process.exit(1)
}
const colors = { dark: '#390812', light: '#F5E9D7' }
await QRCode.toFile('qr.png', url, { width: 1024, margin: 2, color: colors })
await QRCode.toFile('qr.svg', url, { type: 'svg', margin: 2, color: colors })
console.log('Done: qr.png and qr.svg ->', url)
