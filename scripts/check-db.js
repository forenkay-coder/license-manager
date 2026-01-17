const { PrismaClient } = require('@prisma/client')
const { Pool } = require('pg')
const { PrismaPg } = require('@prisma/adapter-pg')
require('dotenv').config()

const connectionString = process.env.DATABASE_URL
const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
    console.log('Checking database connection...')
    try {
        // Attempt a simple query
        await prisma.$queryRaw`SELECT 1`
        console.log('✅ Database connection successful!')
    } catch (e) {
        console.error('❌ Database connection failed!')
        console.error(`Error: ${e.message}`)
        console.error('\nTroubleshooting:')
        console.error('1. Ensure Docker is running and you have started the container: docker-compose up -d')
        console.error('2. Check your .env file matches the docker configuration.')
        process.exit(1)
    } finally {
        await prisma.$disconnect()
        await pool.end()
    }
}

main()
