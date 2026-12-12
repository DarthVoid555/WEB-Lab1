export interface User {
    id: string
    username: string
    password: string
    createdAt: number
  }
  
  export type UserPublic = Omit<User, 'password'>