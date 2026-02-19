import { z } from 'zod'
export const useValidate = <T extends z.ZodRawShape>(data: Record<string, any>, schema: z.ZodObject<T>) => {
  return schema.safeParse(data);
}