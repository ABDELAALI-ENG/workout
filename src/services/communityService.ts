import ApiService from './ApiService'
import type { CommunityPost, Comment } from '@/types'
import { mockPosts } from '../modules/community/mockData'

class CommunityService extends ApiService {
  async getPosts(): Promise<CommunityPost[]> {
    await new Promise(resolve => setTimeout(resolve, 500))
    return mockPosts
  }

  async createPost(postData: Omit<CommunityPost, 'id' | 'createdAt' | 'likes' | 'comments'>): Promise<CommunityPost> {
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const newPost: CommunityPost = {
      id: `post_${Date.now()}`,
      createdAt: new Date(),
      likes: 0,
      comments: [],
      ...postData
    }
    
    mockPosts.unshift(newPost)
    return newPost
  }

  async addComment(postId: string, commentData: Omit<Comment, 'id' | 'createdAt'>): Promise<Comment> {
    await new Promise(resolve => setTimeout(resolve, 600))
    
    const newComment: Comment = {
      id: `comment_${Date.now()}`,
      createdAt: new Date(),
      ...commentData
    }
    
    const post = mockPosts.find(p => p.id === postId)
    if (post) {
      post.comments.push(newComment)
    }
    
    return newComment
  }

  async likePost(postId: string): Promise<number> {
    await new Promise(resolve => setTimeout(resolve, 400))
    
    const post = mockPosts.find(p => p.id === postId)
    if (post) {
      post.likes += 1
      return post.likes
    }
    
    throw new Error('Post not found')
  }
}

export const communityService = new CommunityService()