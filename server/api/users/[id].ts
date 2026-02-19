import { defineEventHandler, readBody, getRouterParam, createError } from 'h3'
import { updateUser } from '#imports';
import type { User } from '~~/server/utils/usersStore';

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(getRouterParam(event, 'id')!)
    const body = await readBody(event)
    const updates = body as Partial<Omit<User, 'id' | 'registrationDate'>>

    // Validate updates if provided
    if (updates.fullName && (!updates.fullName || typeof updates.fullName !== 'string' || updates.fullName.trim().length === 0)) {
      throw createError({ statusCode: 400, statusMessage: 'Full name is required if provided' })
    }

    if (updates.email && (!updates.email || typeof updates.email !== 'string' || !emailRegex.test(updates.email))) {
      throw createError({ statusCode: 400, statusMessage: 'Valid email is required if provided' })
    }

    if (updates.status && (updates.status !== 'active' && updates.status !== 'blocked')) {
      throw createError({ statusCode: 400, statusMessage: 'Status must be active or blocked if provided' })
    }

    const updatedUser = updateUser(id, updates)

    return { data: updatedUser }
  } catch (error) {
    if ((error as Error).message === 'User not found') {
      throw createError({ statusCode: 404, statusMessage: 'User not found' })
    }
    if ((error as any).status) {
      throw error
    }
    throw createError({ statusCode: 500, statusMessage: 'Internal server error' })
  }
})