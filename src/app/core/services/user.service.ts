import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {CreateUserRequest} from '../models/requests.model';
import {Observable} from 'rxjs';
import {PaginatedUserSummaryApiResponse, StringApiResponse} from '../models/responses.model';
import {environment} from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private baseUrl: string = environment.baseURL;

  constructor(private http: HttpClient) {
  }

  public findUsers(page: number, size: number): Observable<PaginatedUserSummaryApiResponse> {
    let queryParams = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PaginatedUserSummaryApiResponse>(`${this.baseUrl}/api/v1/users`, {
      params: queryParams,
    });
  }

  public createUser(request: CreateUserRequest): Observable<StringApiResponse> {
    return this.http.post<StringApiResponse>(`${this.baseUrl}/api/v1/users`, request);
  }

  public deactivateUser(id: number): Observable<StringApiResponse> {
    return this.http.delete<StringApiResponse>(`${this.baseUrl}/api/v1/users/${id}`);
  }
}
