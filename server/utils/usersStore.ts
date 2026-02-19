// server/utils/usersStore.ts
import { faker } from '@faker-js/faker'
import { z } from 'zod'

export const UserSchema = z.object({
  id: z.number(),
  fullName: z.string().min(3),
  email: z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Wrong email address'),
  registrationDate: z.string(),
  status: z.enum(['active', 'blocked'])
})

export type User = z.infer<typeof UserSchema>

let users: User[] = []

// Initialize with fake data
if (users.length === 0) {
  for (let i = 1; i <= 100; i++) {
    users.push({
      id: i,
      fullName: faker.person.fullName(),
      email: faker.internet.email(),
      registrationDate: faker.date.past().toISOString(),
      status: faker.helpers.arrayElement(['active', 'blocked']) as 'active' | 'blocked'
    })
  }
}

export const getUsers = () => users
export const addUser = (user: Omit<User, 'id' | 'registrationDate'>) => {
  const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1
  const newUser: User = {
    ...user,
    id: newId,
    registrationDate: new Date().toISOString()
  }
  users.push(newUser)
  return newUser
}
export const updateUser = (id: number, updates: Partial<Omit<User, 'id' | 'registrationDate'>>) => {
  const index = users.findIndex(u => u.id === id)
  if (index === -1) {
    throw new Error('User not found')
  }
  // @ts-ignore-next-line
  users[index] = {
    ...users[index],
    ...updates
  }
  return users[index]
}
export const searchAndPaginateUsers = (search: string, page: number, limit: number) => {
  let filtered = getUsers()
  if (search) {
    filtered = filtered.filter(user =>
      user.fullName.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    )
  }
  const total = filtered.length
  const offset = (page - 1) * limit
  const data = filtered.slice(offset, offset + limit)
  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  }
}