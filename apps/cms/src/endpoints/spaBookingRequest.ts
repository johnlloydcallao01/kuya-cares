import type { PayloadHandler, PayloadRequest } from 'payload'
import { z } from 'zod'

const treatments = [
  'Full Body Massage',
  'Foot Reflexology',
  'Kids Massage',
  'Shiatsu Massage',
  'Swedish Massage',
  'Thai Massage',
  'Sports/Deep Tissue Massage',
  'Prenatal/Pregnant Massage',
  'Combination Massage',
  'Twin Massage (Four Hands Massage)',
  'Ear Candling',
  'Ventosa Massage',
  'Body Scrub',
  // Keep the previous labels accepted for older clients still in circulation.
  'Sports Massage',
  'Prenatal Massage',
  'Twin / Couples Massage',
  'Ventosa / Cupping Massage',
] as const

const bonuses = [
  'Ventosa Massage',
  'Ventosa / Cupping Massage',
  'Ear Candling',
] as const
const holidayPromo = {
  duration: '2 hours',
  price: 799,
  startTime: '14:00',
  endTime: '18:00',
  displayHours: '2:00 PM to 6:00 PM',
} as const
const packageIds = ['package-1', 'package-2', 'package-3', 'package-4'] as const
const packages = {
  'package-1': {
    name: 'Package 1',
    duration: '1 hour',
    includes: 'Massage + Ear Candling',
    price: 750,
  },
  'package-2': {
    name: 'Package 2',
    duration: '2 hours',
    includes: 'Massage + Ventosa',
    price: 950,
  },
  'package-3': {
    name: 'Package 3',
    duration: '2 hours',
    includes: 'Massage + Body Scrub',
    price: 1250,
  },
  'package-4': {
    name: 'Package 4',
    duration: '2 hours',
    includes: 'Massage + Ear Candling + Ventosa',
    price: 1049,
  },
} as const

const bookingSchema = z
  .object({
    customerName: z.string().trim().min(1).max(100),
    replyNumber: z.string().trim().min(7).max(40).regex(/^[+()\d\s.-]+$/),
    city: z.string().trim().min(1).max(100),
    location: z.string().trim().min(1).max(300),
    preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(isTodayOrFutureInManila),
    preferredTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
    treatment: z.enum(treatments).optional(),
    packageId: z.enum(packageIds).optional(),
    bookingType: z.enum(['standard', 'holiday', 'package']),
    promoBonus: z.union([z.enum(bonuses), z.literal('')]).optional(),
    therapistCount: z.number().int().min(1).max(100),
    notes: z.string().trim().max(500).optional().default(''),
    companyWebsite: z.string().max(300).optional(),
  })
  .superRefine((booking, context) => {
    if (booking.bookingType === 'package') {
      if (!booking.packageId) {
        context.addIssue({
          code: 'custom',
          path: ['packageId'],
          message: 'Choose a massage package.',
        })
      }
      if (booking.treatment) {
        context.addIssue({
          code: 'custom',
          path: ['treatment'],
          message: 'Choose either a package or an individual treatment.',
        })
      }
      return
    }

    if (!booking.treatment) {
      context.addIssue({
        code: 'custom',
        path: ['treatment'],
        message: 'Choose a massage treatment.',
      })
    }

    if (booking.packageId) {
      context.addIssue({
        code: 'custom',
        path: ['packageId'],
        message: 'Choose either a package or an individual treatment.',
      })
    }

    if (booking.bookingType !== 'holiday') return

    if (!booking.promoBonus) {
      context.addIssue({
        code: 'custom',
        path: ['promoBonus'],
        message: 'Choose one free holiday bonus.',
      })
    }

    if (
      booking.preferredTime < holidayPromo.startTime ||
      booking.preferredTime > holidayPromo.endTime
    ) {
      context.addIssue({
        code: 'custom',
        path: ['preferredTime'],
        message: `The holiday promotion is available from ${holidayPromo.displayHours}.`,
      })
    }
  })

const requestWindowMs = 15 * 60 * 1000
const requestLimit = 5
const requestCounts = new Map<string, { count: number; expiresAt: number }>()

function isTodayOrFutureInManila(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  const parsedDate = new Date(Date.UTC(year, month - 1, day))
  if (
    parsedDate.getUTCFullYear() !== year ||
    parsedDate.getUTCMonth() !== month - 1 ||
    parsedDate.getUTCDate() !== day
  ) {
    return false
  }

  const todayParts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Manila',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const values = Object.fromEntries(todayParts.map(({ type, value }) => [type, value]))
  return date >= `${values.year}-${values.month}-${values.day}`
}

function isRateLimited(req: PayloadRequest) {
  const now = Date.now()
  for (const [key, entry] of requestCounts) {
    if (entry.expiresAt <= now) requestCounts.delete(key)
  }

  const forwardedIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  const clientIp = req.headers.get('x-real-ip')?.trim() || forwardedIp || 'unknown'
  if (!requestCounts.has(clientIp) && requestCounts.size >= 5000) {
    const oldestEntry = requestCounts.keys().next().value
    if (oldestEntry) requestCounts.delete(oldestEntry)
  }

  const entry = requestCounts.get(clientIp)
  if (!entry || entry.expiresAt <= now) {
    requestCounts.set(clientIp, { count: 1, expiresAt: now + requestWindowMs })
    return false
  }

  entry.count += 1
  return entry.count > requestLimit
}

function isValidEmail(value: string | undefined): value is string {
  return z.string().email().safeParse(value).success
}

export const spaBookingRequestHandler: PayloadHandler = async (req) => {
  const origin = req.headers.get('origin')
  const allowedOrigins = [
    process.env.SPA_WEB_PROD_URL,
    process.env.SPA_WEB_LOCAL_URL,
  ].filter((allowedOrigin): allowedOrigin is string => Boolean(allowedOrigin))
  if (origin && !allowedOrigins.includes(origin)) {
    return Response.json({ error: 'This request could not be accepted.' }, { status: 403 })
  }

  if (isRateLimited(req)) {
    return Response.json(
      { error: 'Too many requests. Please try again in a few minutes.' },
      { status: 429, headers: { 'Retry-After': '900' } },
    )
  }

  const contentLength = Number(req.headers.get('content-length'))
  if (contentLength > 12_000) {
    return Response.json({ error: 'The booking request is too large.' }, { status: 413 })
  }

  let body: unknown
  try {
    const rawBody = await req.text()
    if (rawBody.length > 12_000) {
      return Response.json({ error: 'The booking request is too large.' }, { status: 413 })
    }
    body = JSON.parse(rawBody)
  } catch {
    return Response.json({ error: 'Please submit a valid booking request.' }, { status: 400 })
  }

  const result = bookingSchema.safeParse(body)
  if (!result.success) {
    return Response.json(
      { error: 'Please check your booking details and try again.' },
      { status: 400 },
    )
  }

  if (result.data.companyWebsite?.trim()) {
    return Response.json({ success: true }, { status: 202 })
  }

  const apiKey = process.env.RESEND_API_KEY?.trim()
  const fromEmail = process.env.SPA_BOOKING_FROM_EMAIL?.trim()
  const recipient = process.env.SPA_BOOKING_NOTIFICATION_EMAIL?.trim()
  const fromName = (process.env.SPA_BOOKING_FROM_NAME?.trim() || 'Spa Central Massage')
    .replace(/[\r\n"<>]/g, ' ')
    .slice(0, 100)
  const replyTo = process.env.SPA_BOOKING_REPLY_TO?.trim() || recipient

  if (
    process.env.ENABLE_EMAIL_NOTIFICATIONS !== 'true' ||
    !apiKey ||
    !isValidEmail(fromEmail) ||
    !isValidEmail(recipient) ||
    !isValidEmail(replyTo)
  ) {
    console.error('[spa-booking] Email service is not configured.')
    return Response.json(
      { error: 'Online booking requests are temporarily unavailable. Please call or text us instead.' },
      { status: 503 },
    )
  }

  const booking = result.data
  const selectedPackage =
    booking.bookingType === 'package' && booking.packageId
      ? packages[booking.packageId]
      : null
  const emailText = [
    'New website massage booking request',
    '',
    `Name: ${booking.customerName}`,
    `Call or text: ${booking.replyNumber}`,
    `Neighborhood or service city: ${booking.city}`,
    `Street address, hotel, or condo: ${booking.location}`,
    `Preferred date: ${booking.preferredDate}`,
    `Preferred time (Philippine time): ${booking.preferredTime}`,
    `Appointment type: ${booking.bookingType === 'holiday' ? `Holiday promo - ${holidayPromo.duration} for PHP ${holidayPromo.price}` : booking.bookingType === 'package' ? 'Massage package request' : 'Standard appointment'}`,
    ...(selectedPackage
      ? [
          `Selected package: ${selectedPackage.name}`,
          `Package duration: ${selectedPackage.duration}`,
          `Package includes: ${selectedPackage.includes}`,
          `Package price: PHP ${selectedPackage.price}`,
          ...(booking.packageId === 'package-1'
            ? ['Availability note: confirm the 1-hour package against the stated 2-hour minimum per therapist.']
            : []),
        ]
      : [`Treatment: ${booking.treatment ?? ''}`]),
    `Number of therapists: ${booking.therapistCount}`,
    ...(booking.bookingType === 'holiday' ? [`Free bonus: ${booking.promoBonus}`] : []),
    `Notes: ${booking.notes || 'None'}`,
    '',
    'This is a request only, not a confirmed appointment. Please contact the customer to confirm availability and details.',
  ].join('\n')

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 8_000)

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        from: `${fromName} <${fromEmail}>`,
        to: [recipient],
        reply_to: replyTo,
        subject: 'New massage booking request | Spa Central Massage',
        text: emailText,
      }),
      signal: controller.signal,
    })

    if (!response.ok) {
      console.error('[spa-booking] Resend rejected the email.', { status: response.status })
      return Response.json(
        { error: 'We could not send your request right now. Please call or text us instead.' },
        { status: 502 },
      )
    }

    return Response.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error(
      '[spa-booking] Email request failed.',
      error instanceof Error ? error.message : 'Unknown error',
    )
    return Response.json(
      { error: 'We could not send your request right now. Please call or text us instead.' },
      { status: 502 },
    )
  } finally {
    clearTimeout(timeout)
  }
}
