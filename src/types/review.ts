export interface ReviewFormData {
  name: string
  email: string
  rating: string
  comment: string
  accept: boolean
}

export interface Review {
  id: number
  name: string
  email: string
  rating: number
  comment: string
  date: string
  imageUrl?: string
}
