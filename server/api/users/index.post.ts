import { UserSchema } from '#server/utils/usersStore'
import { createError } from 'h3'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { fullName, email, status } = body

    const schema = UserSchema.pick({fullName: true, email: true, status: true }).safeParse(body)

    if (!schema.success)
      throw createError({ status: 400, message: JSON.stringify(schema.error) })

    const newUser = addUser({ fullName: fullName.trim(), email, status })

    setResponseStatus(event, 201)
    return { data: newUser }
  } catch (error) {
    if ((error as any).status) {
      throw error
    }
    throw createError({ status: 500, message: 'Internal server error' })
  }
})