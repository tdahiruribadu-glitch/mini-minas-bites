import { PrismaClient } from '@prisma/client'

declare global {
  // Allow global `prisma` to be reused across hot-reloads in development to prevent
  // exhausting database connections.
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined
}

let prisma: PrismaClient

if (!global.prisma) {
  global.prisma = new PrismaClient()
}
prisma = global.prisma

export default prisma
