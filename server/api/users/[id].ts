import { defineEventHandler, readBody, getRouterParam, createError } from 'h3'
import { updateUser } from '#imports';
import { type User, UserSchema } from '~~/server/utils/usersStore';
export default defineEventHandler(async (event) => {
  try {
    const id = parseInt(getRouterParam(event, 'id')!)
    const body = await readBody(event)
    const updates = body as Partial<Omit<User, 'id' | 'registrationDate'>>
    const schema = UserSchema.omit({ id: true, registrationDate: true }).safeParse(updates)

    if (!schema.success)
      throw createError({ status: 400, message: JSON.stringify(schema.error) })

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