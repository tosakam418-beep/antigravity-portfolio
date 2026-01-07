
export interface Post {
  id: string;
  title: string;
  content: string;
  slug: string;
  thumbnail_url: string;
  created_at: string;
  category: string;
}

export interface Skill {
  name: string;
  icon: string;
  color: string;
}

export interface NavItem {
  label: string;
  path: string;
}
