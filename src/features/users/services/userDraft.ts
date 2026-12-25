import { z } from 'zod'
import { userRoleSchema, type UserFormValues } from '../schemas/userSchema'

const draftStorageKey = 'react-user-management-demo-new-user-draft'
const userDraftSchema = z.object({
  name: z.string().optional(),
  email: z.string().optional(),
  role: userRoleSchema.optional(),
})

export const emptyUserFormValues: UserFormValues = {
  name: '',
  email: '',
  role: 'Viewer',
}

export function readUserDraft(): { values: UserFormValues; error?: string } {
  let serialized: string | null
  try {
    serialized = window.localStorage.getItem(draftStorageKey)
  } catch {
    return { values: emptyUserFormValues, error: 'This browser could not read the saved draft.' }
  }

  if (!serialized) return { values: emptyUserFormValues }

  let value: unknown
  try {
    value = JSON.parse(serialized)
  } catch {
    return { values: emptyUserFormValues, error: 'The saved draft could not be read. You can start again.' }
  }

  const parsed = userDraftSchema.safeParse(value)
  if (!parsed.success) {
    return { values: emptyUserFormValues, error: 'The saved draft could not be read. You can start again.' }
  }

  return {
    values: {
      name: parsed.data.name ?? '',
      email: parsed.data.email ?? '',
      role: parsed.data.role ?? 'Viewer',
    },
  }
}

export function saveUserDraft(values: UserFormValues) {
  window.localStorage.setItem(draftStorageKey, JSON.stringify(values))
}

export function clearUserDraft() {
  window.localStorage.removeItem(draftStorageKey)
}
