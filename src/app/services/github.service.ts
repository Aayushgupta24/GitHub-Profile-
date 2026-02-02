import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of } from 'rxjs';
import {
  GitHubUser,
  GraphQLContributionResponse,
  ContributionCalendar,
} from '../models/github-user.model';

const GITHUB_API = 'https://api.github.com';
const GITHUB_GRAPHQL = 'https://api.github.com/graphql';

@Injectable({ providedIn: 'root' })
export class GithubService {
  private http = inject(HttpClient);

  getUser(username: string): Observable<GitHubUser | null> {
    return this.http
      .get<GitHubUser>(`${GITHUB_API}/users/${username}`)
      .pipe(catchError(() => of(null)));
  }

  /**
   * GitHub does not expose contribution calendar via REST.
   * We use GraphQL API - it requires a token for higher rate limits.
   * For unauthenticated: use Skyline or scrape. Here we use GraphQL
   * (works without token for public data but has lower rate limit).
   */
  getContributionCalendar(
    username: string,
    from: string,
    to: string
  ): Observable<ContributionCalendar | null> {
    const query = `
      query($user: String!, $from: DateTime!, $to: DateTime!) {
        user(login: $user) {
          contributionsCollection(from: $from, to: $to) {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  contributionCount
                  date
                  weekday
                }
              }
            }
          }
        }
      }
    `;
    const variables = { user: username, from, to };
    return this.http
      .post<GraphQLContributionResponse>(GITHUB_GRAPHQL, { query, variables })
      .pipe(
        map((res) => res.data?.user?.contributionsCollection?.contributionCalendar ?? null),
        catchError(() => of(null))
      );
  }
}
