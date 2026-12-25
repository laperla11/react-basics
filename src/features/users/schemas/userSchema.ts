import { z } from 'zod'

export const userRoleSchema = z.enum(['Admin', 'Editor', 'Viewer'])

export const userSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().trim().email('Enter a valid email address'),
  role: userRoleSchema,
})

export const userProfileSchema = userSchema.pick({ name: true, email: true })
export const userAccessSchema = userSchema.pick({ role: true })

export type UserFormValues = z.infer<typeof userSchema>
