export interface CreateUserRequest {
  username: string
  display_name: string
  biography: string
  avatar_url: string
}

export interface CreatePostRequest {
  content: string
  author_id: number
}

export interface CreateCommentRequest {
  content: string
  author_id: number
  post_id: number
}

export enum FollowOperationTypeEnum {
  Follow = 'FOLLOW',
  Unfollow = 'UNFOLLOW',
}

export interface OperateFollowRequest {
  follow_operation_type: FollowOperationTypeEnum
  follower_id: number
  followed_id: number
}

