
export interface PostModel {
  id: number;
  image: string;
  text: string;
  date: string;
  lesson_num: number;
  title: string;
  author: number;
  description?: string;
}

export type PostVariant = 'small' | 'medium' | 'large';

export type FilterType = 'all' | 'favorite' | 'popular';

export interface PostsResponse {
  count: number;
  results: PostModel[];
}

export interface FetchPostsArgs {
  page?: number;
  limit?: number;
  search?: string;
}

export interface PostsState {
  posts: PostModel[];
  count: number;
  page: number;
  limit: number;
  loading: boolean;
  error: string | null;
  latestRequestId: string | null;
  currentPost: PostModel | null;
  currentPostLoading: boolean;
  currentPostError: string | null;
}

export interface UserProfile {
  id: number;
  username: string;
  email: string;
  fullName?: string;
  courseGroup?: number | null;
}

export interface PreviewItem {
  image: string;
  title: string;
}

export interface MyPostsState {
  posts: PostModel[];
  count: number;
  loading: boolean;
  error: string | null;
}
