import { Injectable } from '@angular/core';
import { Repository } from '../models/repository.model';

@Injectable({ providedIn: 'root' })
export class MockDataService {
  getPopularRepositories(): Repository[] {
    return [
      {
        name: 'Complete-Python-3-Bootcamp',
        description: 'Course Files for Complete Python 3 Bootcamp Course on Udemy',
        language: 'Jupyter Notebook',
        languageColor: '#da5b0b',
        isPublic: true,
        forkInfo: 'Forked from Pierian-Data/Complete-Python-3-Bootcamp',
      },
      {
        name: 'flutter-examples',
        description: 'Flutter sample apps and widgets',
        language: 'Dart',
        languageColor: '#00B4AB',
        isPublic: true,
        forkInfo: undefined,
      },
      {
        name: 'uptime_webapp',
        description: 'UptimeAI web application',
        language: 'TypeScript',
        languageColor: '#3178c6',
        isPublic: true,
        forkInfo: undefined,
      },
      {
        name: 'uptime_server',
        description: 'Backend server for UptimeAI',
        language: 'Python',
        languageColor: '#3572A5',
        isPublic: true,
        forkInfo: undefined,
      },
      {
        name: 'react-dashboard',
        description: 'Dashboard built with React',
        language: 'JavaScript',
        languageColor: '#f1e05a',
        isPublic: true,
        forkInfo: undefined,
      },
      {
        name: 'uptime_ml',
        description: 'Machine learning models for UptimeAI',
        language: 'Python',
        languageColor: '#3572A5',
        isPublic: true,
        forkInfo: undefined,
      },
    ];
  }

  getActivityRepositories(): string[] {
    return [
      'UptimeAI/uptime_webapp',
      'UptimeAI/uptime_server',
      'UptimeAI/uptime_ml',
      'and 13 other repositories',
    ];
  }

  getCodeReviewStats(): { commits: number; pullRequests: number; issues: number } {
    return { commits: 83, pullRequests: 17, issues: 0 };
  }

  getContributionActivity(): {
    month: string;
    commits: number;
    repos: number;
    pullRequests: number;
    reposWithPRs: { name: string; merged: number; open?: number }[];
  } {
    return {
      month: 'October 2025',
      commits: 56,
      repos: 11,
      pullRequests: 29,
      reposWithPRs: [
        { name: 'UptimeAI/uptime_webapp', merged: 16, open: 1 },
        { name: 'UptimeAI/uptime_server', merged: 5 },
        { name: 'UptimeAI/uptime_ml', merged: 4 },
        { name: 'UptimeAI/uptime_dashboard', merged: 3 },
        { name: 'UptimeAI/uptime_api', merged: 1 },
      ],
    };
  }
}
