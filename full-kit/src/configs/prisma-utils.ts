// import { PrismaClient } from "@/prisma/generated/prisma/client"

// export function createPrismaClient() {
//   return new PrismaClient({
//     log: ['query', 'info', 'warn', 'error']
//   })
// }

import { PrismaClient } from '@/prisma/generated/prisma/index'
import prisma from "@/lib/prisma"

/**
 * Returns the shared Prisma client instance with additional logging
 * This is now just a wrapper around the singleton instance for backward compatibility
 */
export function createPrismaClient() {
  if (process.env.NODE_ENV === 'development') {
    // Enable additional logging in development
    prisma.$on('query' as never, (e: any) => {
      console.log('Query:', e.query)
      console.log('Params:', e.params)
    })
  }
  return prisma
}
