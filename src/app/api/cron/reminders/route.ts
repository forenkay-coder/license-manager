import { prisma } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
    // Verify Vercel Cron signature if needed in production
    // const authHeader = request.headers.get('authorization');
    // if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) { ... }

    try {
        const today = new Date()
        const thirtyDaysFromNow = new Date()
        thirtyDaysFromNow.setDate(today.getDate() + 30)

        // Find licenses expiring in the next 30 days that are Active
        // In a real app, we would track "lastReminderSent" to avoid spamming everyday.
        // For this generic demo, we just list them.
        const expiringLicenses = await prisma.license.findMany({
            where: {
                expiryDate: {
                    lte: thirtyDaysFromNow,
                    gte: today
                },
                status: 'Active'
            }
        })

        console.log(`[Cron] Found ${expiringLicenses.length} expiring licenses.`)

        const results = []

        for (const license of expiringLicenses) {
            // Mock sending email
            console.log(`
      ---------------------------------------------------
      [REMINDER SENT]
      To: ${license.email}
      Subject: License Expiry Warning: ${license.name}
      Body: Your license for ${license.name} expires on ${license.expiryDate.toDateString()}.
      Please renew it soon.
      ---------------------------------------------------
      `)
            results.push({ id: license.id, email: license.email, sent: true })
        }

        return NextResponse.json({ success: true, processed: results.length, details: results })
    } catch (error) {
        console.error("[Cron] Error:", error)
        return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 })
    }
}
