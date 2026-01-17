'use server'

import { prisma } from '@/lib/db'
import { revalidatePath } from 'next/cache'

export async function getLicenses() {
    try {
        return await prisma.license.findMany({
            orderBy: { expiryDate: 'asc' }
        })
    } catch (error) {
        console.error("Database Error:", error)
        return []
    }
}

export async function createLicense(formData: FormData) {
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const expiryDate = formData.get('expiryDate') as string
    const key = formData.get('key') as string

    if (!name || !email || !expiryDate) {
        throw new Error('Missing required fields')
    }

    await prisma.license.create({
        data: {
            name,
            email,
            expiryDate: new Date(expiryDate),
            key: key || undefined,
            status: 'Active'
        }
    })

    revalidatePath('/licenses')
    revalidatePath('/')
}

export async function deleteLicense(id: string) {
    await prisma.license.delete({
        where: { id }
    })
    revalidatePath('/licenses')
    revalidatePath('/')
}

export async function getDashboardStats() {
    const total = await prisma.license.count()
    const active = await prisma.license.count({ where: { status: 'Active' } })

    // Expiring in next 30 days
    const thirtyDaysFromNow = new Date()
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30)

    const expiringSoon = await prisma.license.count({
        where: {
            expiryDate: {
                lte: thirtyDaysFromNow,
                gte: new Date()
            },
            status: 'Active'
        }
    })

    return { total, active, expiringSoon }
}
