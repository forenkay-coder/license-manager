const { PrismaClient } = require('@prisma/client')
const { Pool } = require('pg')
const { PrismaPg } = require('@prisma/adapter-pg')
require('dotenv').config()

const connectionString = process.env.DATABASE_URL
const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
    console.log('🌱 Seeding database...')

    // Clear existing data (optional, but good for consistent testing)
    // await prisma.license.deleteMany({}) 

    const today = new Date()

    // 1. Active, expires in 6 months
    const futureDate = new Date(today)
    futureDate.setMonth(today.getMonth() + 6)

    // 2. Active, expires in 2 days (Should trigger reminder)
    const soonDate = new Date(today)
    soonDate.setDate(today.getDate() + 2)

    // 3. Expired 10 days ago
    const expiredDate = new Date(today)
    expiredDate.setDate(today.getDate() - 10)

    const data = [
        {
            name: 'Adobe Creative Cloud',
            key: '1234-5678-9012-3456',
            email: 'admin@example.com',
            expiryDate: futureDate,
            status: 'Active'
        },
        {
            name: 'JetBrains All Products',
            key: 'JB-2024-KEY-999',
            email: 'dev@example.com',
            expiryDate: soonDate,
            status: 'Active'
        },
        {
            name: 'Legacy Firewall',
            key: 'FW-2020-OLD',
            email: 'ops@example.com',
            expiryDate: expiredDate,
            status: 'Expired'
        }
    ]

    for (const item of data) {
        const license = await prisma.license.create({ data: item })
        console.log(`Created license: ${license.name} (ID: ${license.id})`)
    }

    console.log('✅ Seeding finished.')
}

main()
    .catch(e => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
        await pool.end()
    })
