import { Injectable } from '@angular/core';
import {environment} from '../../../environments/environment';
import {HttpClient, HttpParams} from '@angular/common/http';
import {OperateFollowRequest} from '../models/requests.model';
import {PaginatedUserSummaryApiResponse, StringApiResponse} from '../models/responses.model';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SocialService {
  private baseUrl: string = environment.baseURL;

  constructor(private http: HttpClient) {}

  public operateFollow(request: OperateFollowRequest): Observable<StringApiResponse> {
      return this.http.post<StringApiResponse>(`${this.baseUrl}/api/v1/follow`, request);
  }

  public findFollowers(userId: number, page: number, size: number): Observable<PaginatedUserSummaryApiResponse> {
    let queryParams = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PaginatedUserSummaryApiResponse>(`${this.baseUrl}/api/v1/follows/${userId}/followers`, {
      params: queryParams
    });
  }


  public findFollowing(userId: number, page: number, size: number) {
    let queryParams = new HttpParams()
    .set('page', page)
    .set('size', size);

    return this.http.get(`${this.baseUrl}/api/v1/follows/${userId}/followed`, {
      params: queryParams
    })
  }
}
