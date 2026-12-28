export type CommunityService = {
  title: string
  description: string
  icon: 'community' | 'calendar' | 'support'
}

// Service descriptions await confirmation from the community.
export const communityServices: CommunityService[] = []
