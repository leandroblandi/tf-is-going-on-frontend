import { Injectable } from '@angular/core';
import {environment} from '../../../environments/environment';
import {HttpClient, HttpParams} from '@angular/common/http';
import {CreatePostRequest} from '../models/requests.model';
import {Observable} from 'rxjs';
import {PaginatedPostsApiResponse, StringApiResponse} from '../models/responses.model';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private baseUrl: string = environment.baseURL;

  constructor(private http: HttpClient) {
  }

  public createPost(request: CreatePostRequest): Observable<StringApiResponse> {
    return this.http.post<StringApiResponse>(`${this.baseUrl}/api/v1/posts`, request);
  }

  public findPostsFromFollowedUsers(userId: number, page: number, size: number): Observable<PaginatedPostsApiResponse> {
    let queryParams = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PaginatedPostsApiResponse>(`${this.baseUrl}/api/v1/posts/${userId}/feed`, {
      params: queryParams
    })
  }

  public likePost(postId: number, userId: number): Observable<StringApiResponse> {
    let queryParams = new HttpParams()
      .set('user_id', userId);

    return this.http.patch<StringApiResponse>(`${this.baseUrl}/api/v1/posts/${postId}`, {
      params: queryParams
    });
  }

  public deletePost(postId: number): Observable<StringApiResponse> {
    return this.http.delete<StringApiResponse>(`${this.baseUrl}/api/v1/posts/${postId}`);
  }
}
