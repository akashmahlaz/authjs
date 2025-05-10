import { hashSync, genSaltSync, compareSync } from 'bcryptjs'

export const saltAndHashPassword = (password: string) => {
  const salt = genSaltSync(10)
  return hashSync(password, salt)
}