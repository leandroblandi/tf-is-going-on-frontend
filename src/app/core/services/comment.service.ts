import { Injectable } from '@angular/core';
import {environment} from '../../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {CreateCommentRequest} from '../models/requests.model';
import {Observable} from 'rxjs';
import {StringApiResponse} from '../models/responses.model';

@Injectable({
  providedIn: 'root',
})
export class CommentService {
  private baseUrl: string = environment.baseURL;

  constructor(private http: HttpClient) {}

  public createComment(request: CreateCommentRequest): Observable<StringApiResponse> {
    return this.http.post<StringApiResponse>(`${this.baseUrl}/api/v1/comments`, request);
  }

  public deleteComment(commentId: number): Observable<StringApiResponse> {
    return this.http.delete<StringApiResponse>(`${this.baseUrl}/api/v1/comments/${commentId}`);
  }
}
