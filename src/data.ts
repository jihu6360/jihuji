import { Post, Story, User } from './types';

export const currentUser: User = {
  id: 'me',
  username: 'jihu_dev',
  fullName: 'Jihu Kim',
  avatar: 'https://picsum.photos/seed/me/150/150',
};

export const mockUsers: User[] = [
  { id: '1', username: 'nature_lover', fullName: 'Nature Lover', avatar: 'https://picsum.photos/seed/user1/150/150', isVerified: true },
  { id: '2', username: 'tech_guru', fullName: 'Tech Guru', avatar: 'https://picsum.photos/seed/user2/150/150' },
  { id: '3', username: 'foodie_explorer', fullName: 'Foodie Explorer', avatar: 'https://picsum.photos/seed/user3/150/150', isVerified: true },
  { id: '4', username: 'travel_bug', fullName: 'Travel Bug', avatar: 'https://picsum.photos/seed/user4/150/150' },
  { id: '5', username: 'art_gallery', fullName: 'Art Gallery', avatar: 'https://picsum.photos/seed/user5/150/150' },
];

export const mockStories: Story[] = mockUsers.map(user => ({
  id: user.id,
  user,
  hasUnread: true,
}));

export const mockPosts: Post[] = [
  {
    id: 'p1',
    user: mockUsers[0],
    imageUrl: 'https://picsum.photos/seed/post1/1080/1080',
    caption: 'Beautiful morning in the mountains! 🏔️ #nature #adventure',
    likes: 1234,
    timestamp: '2 hours ago',
    comments: [
      { id: 'c1', username: 'travel_bug', text: 'Wow, amazing view!', timestamp: '1h' },
      { id: 'c2', username: 'tech_guru', text: 'What camera did you use?', timestamp: '30m' },
    ],
  },
  {
    id: 'p2',
    user: mockUsers[1],
    imageUrl: 'https://picsum.photos/seed/post2/1080/1350',
    caption: 'New setup is finally complete. 💻✨ #workspace #tech',
    likes: 856,
    timestamp: '5 hours ago',
    comments: [
      { id: 'c3', username: 'nature_lover', text: 'Looks so clean!', timestamp: '4h' },
    ],
  },
  {
    id: 'p3',
    user: mockUsers[2],
    imageUrl: 'https://picsum.photos/seed/post3/1080/1080',
    caption: 'Best pasta I have ever had. 🍝🇮🇹 #foodie #italy',
    likes: 2105,
    timestamp: '1 day ago',
    comments: [],
  },
];
