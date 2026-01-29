import { PrismaClient } from '@prisma/client';

// Singleton pattern for Prisma client
const globalForPrisma = globalThis;

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

/**
 * Save or update a user's solution
 */
export async function saveSolution({ pattern, slug, code, passed, userId = null }) {
  return prisma.solution.upsert({
    where: {
      pattern_slug_userId: { pattern, slug, userId },
    },
    update: {
      code,
      passed,
      updatedAt: new Date(),
    },
    create: {
      pattern,
      slug,
      code,
      passed,
      userId,
    },
  });
}

/**
 * Get a user's solution for a problem
 */
export async function getSolution({ pattern, slug, userId = null }) {
  return prisma.solution.findUnique({
    where: {
      pattern_slug_userId: { pattern, slug, userId },
    },
  });
}

/**
 * Update problem progress
 */
export async function updateProgress({ pattern, slug, passed, userId = null }) {
  const existing = await prisma.problemProgress.findUnique({
    where: {
      pattern_slug_userId: { pattern, slug, userId },
    },
  });

  if (existing) {
    return prisma.problemProgress.update({
      where: { id: existing.id },
      data: {
        attempts: existing.attempts + 1,
        completed: existing.completed || passed,
        completedAt: passed && !existing.completed ? new Date() : existing.completedAt,
      },
    });
  }

  return prisma.problemProgress.create({
    data: {
      pattern,
      slug,
      attempts: 1,
      completed: passed,
      completedAt: passed ? new Date() : null,
      userId,
    },
  });
}

/**
 * Get all progress for a user
 */
export async function getAllProgress(userId = null) {
  return prisma.problemProgress.findMany({
    where: { userId },
    select: {
      pattern: true,
      slug: true,
      completed: true,
      attempts: true,
    },
  });
}
