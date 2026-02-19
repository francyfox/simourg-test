import { searchAndPaginateUsers } from '#server/utils/usersStore'
import { getQuery } from 'h3'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const page = parseInt(query.page as string) || 1
  const limit = parseInt(query.limit as string) || 40
  const search = query.search as string || ''

  const result = searchAndPaginateUsers(search, page, limit)
  return result
})