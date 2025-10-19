import { PrismaClient } from '@/prisma/generated/prisma/index'

// Add PrismaClient to the Node.js global type
declare global {
  var prisma: PrismaClient | undefined
}

// Configure Prisma client
const prisma = global.prisma || new PrismaClient({
  log: process.env.NODE_ENV === 'development' 
    ? ['query', 'error', 'warn'] 
    : ['error']
})

// In development, prevent multiple instances of Prisma Client
if (process.env.NODE_ENV !== 'production') {
  global.prisma = prisma
}

export default prisma
