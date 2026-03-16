export interface User {
  _id: string
  name: string
  email: string
  role: 'user' | 'admin'
  avatar?: string
  createdAt: string
  updatedAt: string
}

export interface AuthUser extends User {
  token: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
}
