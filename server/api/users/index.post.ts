import { emailRegex } from '#server/utils/usersStore'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { fullName, email, status } = body

    if (!fullName || typeof fullName !== 'string' || fullName.trim().length === 0) {
      throw createError({ status: 400, message: 'Full name is required' })
    }

    if (!email || typeof email !== 'string' || !emailRegex.test(email)) {
      throw createError({ status: 400, message: 'Valid email is required' })
    }

    if (!status || (status !== 'active' && status !== 'blocked')) {
      throw createError({ status: 400, message: 'Status must be active or blocked' })
    }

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