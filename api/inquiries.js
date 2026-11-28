const MAX_REQUEST_BYTES = 3_000_000
const MAX_FILE_BYTES = 2 * 1024 * 1024
const allowedExtensions = new Set(['.stl', '.3mf', '.obj', '.step', '.stp', '.png', '.jpg', '.jpeg', '.pdf'])
const allowedItems = new Set([
  'Custom keychain',
  'Desk nameplate',
  'Home or desk print',
  'Device holder or stand',
  'Custom photo frame',
  'LED light or lamp',
  'Character figure or toy',
  'Functional part or repair',
  'Miniature or toy',
  'Collectible or display piece',
  'I have a 3D file to print',
  'I need design help',
])

export const config = { api: { bodyParser: false } }

async function readJson(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_REQUEST_BYTES) throw new Error('The request is too large. Please use a smaller file.')
    chunks.push(chunk)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

function clean(value, max = 3000) {
  return String(value ?? '').trim().slice(0, max)
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  let body
  try {
    body = await readJson(req)
  } catch (error) {
    return res.status(400).json({ error: error.message || 'Please send a valid inquiry.' })
  }

  // Quietly accept honeypot submissions without forwarding spam to the studio.
  if (clean(body.website, 200)) return res.status(200).json({ ok: true })

  const name = clean(body.name, 120)
  const email = clean(body.email, 254)
  const item = clean(body.item, 80)
  const quantity = clean(body.quantity, 40)
  const details = clean(body.details, 3000)
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !allowedItems.has(item) || !quantity) {
    return res.status(400).json({ error: 'Please check your name, email, order type, and quantity.' })
  }

  let attachment
  if (body.attachment) {
    const filename = clean(body.attachment.name, 180).replace(/[\\/\r\n]/g, '_')
    const extension = filename.slice(filename.lastIndexOf('.')).toLowerCase()
    const base64 = String(body.attachment.data ?? '')
    const approximateBytes = Math.floor(base64.length * 3 / 4)
    if (!allowedExtensions.has(extension) || !base64 || approximateBytes > MAX_FILE_BYTES || !/^[A-Za-z0-9+/]+={0,2}$/.test(base64)) {
      return res.status(400).json({ error: 'That attachment is not supported or is over the 2 MB limit.' })
    }
    attachment = { filename, content: base64 }
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.ORDER_TO_EMAIL
  const from = process.env.ORDER_FROM_EMAIL
  if (!apiKey || !to || !from) {
    return res.status(503).json({ error: 'The inquiry inbox is not connected yet. Please email the studio directly while it is being set up.' })
  }

  const design = body.design && typeof body.design === 'object' ? body.design : null
  const designLines = design
    ? [`Saved preview: ${clean(design.type, 20)}`, `Preview text: ${clean(design.text, 80)}`, `Preview color: ${clean(design.color, 40)}`, design.font ? `Preview font: ${clean(design.font, 40)}` : '']
    : []
  const text = [
    'New 3D print inquiry',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Request: ${item}`,
    `Quantity: ${quantity}`,
    `Details: ${details || 'None provided'}`,
    ...designLines.filter(Boolean),
    `Attachment: ${attachment?.filename || 'None'}`,
  ].join('\n')

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `3D print inquiry: ${item}`,
        text,
        ...(attachment ? { attachments: [attachment] } : {}),
      }),
    })
    if (!response.ok) return res.status(502).json({ error: 'The studio inbox could not accept the inquiry. Please try again or email us directly.' })
    return res.status(200).json({ ok: true })
  } catch {
    return res.status(502).json({ error: 'We could not reach the inquiry service. Please try again or email us directly.' })
  }
}
