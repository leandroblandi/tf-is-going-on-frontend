
// ApiResponse<String>

export interface StringApiResponse {
  success: boolean
  message: string
  data: any
  timestamp: string
}

// ApiResponse<Page<PostResponse>>

export interface PaginatedPostsApiResponse {
  success: boolean
  message: any
  data: PagedPostsResponse
  timestamp: string
}


export interface PagedPostsResponse {
  content: PostResponse[]
  page: PageInfoResponse
}

export interface PostResponse {
  id: number
  content: string
  author: AuthorResponse
  likes: string[]
  comments: CommentResponse[]
  published_at: string
}

export interface AuthorResponse {
  username: string
  display_name: string
  avatar_url: string
}

export interface CommentResponse {
  id: number
  author: AuthorResponse
  content: string
  published_at: string
}

export interface PageInfoResponse {
  size: number
  number: number
  totalElements: number
  totalPages: number
}

// ApiResponse<Page<UserSummaryResponse>>

export interface PaginatedUserSummaryApiResponse {
  success: boolean
  message: any
  data: PageUserSummaryResponse
  timestamp: string
}

export interface PageUserSummaryResponse {
  content: UserSummaryResponse[]
  page: PageInfoResponse
}

export interface UserSummaryResponse {
  username: string
  display_name: string
  avatar_url: string
}
