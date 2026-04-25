export interface Author {
  id: string
  name: string
  avatar: string
}

export interface Comment {
  id: string
  content: string
  author: Author
  createdAt: string
}

export interface CommunityPost {
  id: string
  content: string
  author: Author
  image?: string
  likes: number
  comments: Comment[]
  createdAt: string
  category: 'general' | 'workout' | 'nutrition' | 'progress' | 'tips'
  isLiked: boolean
  showComments: boolean
  newComment?: string
}