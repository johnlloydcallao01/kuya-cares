import type { PayloadRequest } from 'payload'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { spaBookingRequestHandler } from '../../src/endpoints/spaBookingRequest'

const booking = {
  customerName: 'Sample Customer',
  replyNumber: '+639060688100',
  city: 'Taguig',
  location: 'Sample address',
  preferredDate: '2099-01-01',
  preferredTime: '15:00',
  treatment: 'Swedish Massage',
  bookingType: 'standard',
  promoBonus: '',
  therapistCount: 1,
  notes: 'Please call before arrival.',
  companyWebsite: '',
}

let nextIp = 1

function makeRequest(body: unknown, origin = 'http://localhost:3003') {
  return new Request('http://localhost:3001/api/spa-central/booking-request', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      origin,
      'x-forwarded-for': `198.51.100.${nextIp++}`,
    },
    body: JSON.stringify(body),
  }) as unknown as PayloadRequest
}

describe('Spa Central booking request endpoint', () => {
  beforeEach(() => {
    vi.stubEnv('RESEND_API_KEY', 'test-resend-key')
    vi.stubEnv('ENABLE_EMAIL_NOTIFICATIONS', 'true')
    vi.stubEnv('SPA_WEB_LOCAL_URL', 'http://localhost:3003')
    vi.stubEnv('SPA_WEB_PROD_URL', 'https://kuyacares.com')
    vi.stubEnv('SPA_BOOKING_FROM_EMAIL', 'bookings@kuyacares.com')
    vi.stubEnv('SPA_BOOKING_NOTIFICATION_EMAIL', 'centralmassages@gmail.com')
    vi.stubEnv('SPA_BOOKING_FROM_NAME', 'Spa Central Massage')
    vi.stubEnv('SPA_BOOKING_REPLY_TO', 'centralmassages@gmail.com')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  it('sends a validated booking to the configured business inbox', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)

    const response = await spaBookingRequestHandler(makeRequest(booking))
    const email = JSON.parse(fetchMock.mock.calls[0][1].body as string)

    expect(response.status).toBe(200)
    expect(fetchMock).toHaveBeenCalledOnce()
    expect(fetchMock.mock.calls[0][0]).toBe('https://api.resend.com/emails')
    expect(email).toMatchObject({
      from: 'Spa Central Massage <bookings@kuyacares.com>',
      to: ['centralmassages@gmail.com'],
      reply_to: 'centralmassages@gmail.com',
      subject: 'New massage booking request | Spa Central Massage',
    })
    expect(email.text).toContain('Sample Customer')
  })

  it('accepts newly listed treatments and includes them in the booking email', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)

    const response = await spaBookingRequestHandler(
      makeRequest({ ...booking, treatment: 'Foot Reflexology' }),
    )
    const email = JSON.parse(fetchMock.mock.calls[0][1].body as string)

    expect(response.status).toBe(200)
    expect(email.text).toContain('Treatment: Foot Reflexology')
  })

  it('accepts the flyer name for prenatal massage', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)

    const response = await spaBookingRequestHandler(
      makeRequest({ ...booking, treatment: 'Prenatal/Pregnant Massage' }),
    )
    const email = JSON.parse(fetchMock.mock.calls[0][1].body as string)

    expect(response.status).toBe(200)
    expect(email.text).toContain('Treatment: Prenatal/Pregnant Massage')
  })

  it('sends a selected massage package and its current price to the business inbox', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)

    const response = await spaBookingRequestHandler(
      makeRequest({
        ...booking,
        treatment: undefined,
        bookingType: 'package',
        packageId: 'package-2',
      }),
    )
    const email = JSON.parse(fetchMock.mock.calls[0][1].body as string)

    expect(response.status).toBe(200)
    expect(email.text).toContain('Selected package: Package 2')
    expect(email.text).toContain('Package includes: Massage + Ventosa')
    expect(email.text).toContain('Package price: PHP 950')
  })

  it('rejects package requests without a valid package selection', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    const response = await spaBookingRequestHandler(
      makeRequest({
        ...booking,
        treatment: undefined,
        bookingType: 'package',
        packageId: '',
      }),
    )

    expect(response.status).toBe(400)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('rejects invalid holiday requests without sending email', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    const response = await spaBookingRequestHandler(
      makeRequest({
        ...booking,
        bookingType: 'holiday',
        preferredTime: '13:59',
        promoBonus: '',
      }),
    )

    expect(response.status).toBe(400)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('accepts the current holiday bonus label and includes the offer in the email', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)

    const response = await spaBookingRequestHandler(
      makeRequest({
        ...booking,
        bookingType: 'holiday',
        preferredTime: '18:00',
        promoBonus: 'Ventosa Massage',
      }),
    )
    const email = JSON.parse(fetchMock.mock.calls[0][1].body as string)

    expect(response.status).toBe(200)
    expect(email.text).toContain('Holiday promo - 2 hours for PHP 799')
    expect(email.text).toContain('Free bonus: Ventosa Massage')
  })

  it('rejects origins not configured for the Spa website', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    const response = await spaBookingRequestHandler(
      makeRequest(booking, 'https://unapproved.example'),
    )

    expect(response.status).toBe(403)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('rejects oversized payloads before attempting email delivery', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    const response = await spaBookingRequestHandler(
      makeRequest({ ...booking, extra: 'x'.repeat(13_000) }),
    )

    expect(response.status).toBe(413)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('accepts honeypot submissions without sending email', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    const response = await spaBookingRequestHandler(
      makeRequest({ ...booking, companyWebsite: 'filled by bot' }),
    )
    const body = await response.json()

    expect(response.status).toBe(202)
    expect(body).toEqual({ success: true })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('surfaces Resend delivery failures without reporting success', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response(null, { status: 422 })),
    )

    const response = await spaBookingRequestHandler(makeRequest(booking))

    expect(response.status).toBe(502)
    await expect(response.json()).resolves.toMatchObject({
      error: expect.stringContaining('could not send'),
    })
  })
})
