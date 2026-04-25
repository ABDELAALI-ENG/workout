import type { CommunityPost } from '@/types'

export const mockPosts: CommunityPost[] = [
  {
    id: 'cp1',
    author: {
      id: 'u1',
      name: 'Sarah Johnson',
      avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=random'
    },
    content: 'Just completed my first 5K run! Feeling amazing 🏃‍♀️💪 #fitnessjourney #running',
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400&h=300&fit=crop',
    likes: 24,
    comments: [
      {
        id: 'c1',
        author: {
          id: 'u2',
          name: 'Mike Chen',
          avatar: 'https://ui-avatars.com/api/?name=Mike+Chen&background=random'
        },
        content: 'Congratulations! That\'s awesome progress!',
        createdAt: new Date('2024-01-15T10:30:00')
      }
    ],
    createdAt: new Date('2024-01-15T09:15:00')
  },
  {
    id: 'cp2',
    author: {
      id: 'u3',
      name: 'Alex Rodriguez',
      avatar: 'https://ui-avatars.com/api/?name=Alex+Rodriguez&background=random'
    },
    content: 'Meal prep Sunday! Ready for a healthy week ahead 🥗✨ #mealprep #healthyeating',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop',
    likes: 18,
    comments: [
      {
        id: 'c2',
        author: {
          id: 'u4',
          name: 'Emma Wilson',
          avatar: 'https://ui-avatars.com/api/?name=Emma+Wilson&background=random'
        },
        content: 'Looks delicious! What\'s your favorite protein?',
        createdAt: new Date('2024-01-14T16:45:00')
      }
    ],
    createdAt: new Date('2024-01-14T15:20:00')
  },
  {
    id: 'cp3',
    author: {
      id: 'u5',
      name: 'David Kim',
      avatar: 'https://ui-avatars.com/api/?name=David+Kim&background=random'
    },
    content: 'Hit a new PR today on deadlifts - 185lbs! The grind is worth it 💪 #strengthtraining #PR',
    likes: 31,
    comments: [
      {
        id: 'c3',
        author: {
          id: 'u1',
          name: 'Sarah Johnson',
          avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=random'
        },
        content: 'Incredible work! So inspiring to see your progress!',
        createdAt: new Date('2024-01-14T12:10:00')
      },
      {
        id: 'c4',
        author: {
          id: 'u6',
          name: 'Lisa Thompson',
          avatar: 'https://ui-avatars.com/api/?name=Lisa+Thompson&background=random'
        },
        content: 'That\'s amazing! What\'s your training program?',
        createdAt: new Date('2024-01-14T13:25:00')
      }
    ],
    createdAt: new Date('2024-01-14T11:05:00')
  },
  {
    id: 'cp4',
    author: {
      id: 'u7',
      name: 'Maria Garcia',
      avatar: 'https://ui-avatars.com/api/?name=Maria+Garcia&background=random'
    },
    content: 'Morning meditation session complete. Starting the day with clarity and purpose 🧘‍♀️ #mindfulness #mentalhealth',
    likes: 15,
    comments: [],
    createdAt: new Date('2024-01-13T07:30:00')
  }
]