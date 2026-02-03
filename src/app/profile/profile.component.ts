import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs/operators';
import { NavigationEnd } from '@angular/router';
import { GithubService } from '../services/github.service';
import { MockDataService } from '../services/mock-data.service';
import { GitHubUser, ContributionCalendar } from '../models/github-user.model';
import { HeaderComponent } from './header/header.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { PopularReposComponent } from './popular-repos/popular-repos.component';
import { ContributionHeatmapComponent } from './contribution-heatmap/contribution-heatmap.component';
import { ActivityComponent } from './activity/activity.component';

const DEFAULT_USER = 'shreeramk';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    HeaderComponent,
    SidebarComponent,
    PopularReposComponent,
    ContributionHeatmapComponent,
    ActivityComponent,
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
})
export class ProfileComponent implements OnInit {
  private github = inject(GithubService);
  private mockData = inject(MockDataService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  user = signal<GitHubUser | null>(null);
  calendar = signal<ContributionCalendar | null>(null);
  contributionYears = signal<number[]>([]);
  selectedContributionYear = signal(new Date().getFullYear());
  userLoading = signal(true);
  calendarLoading = signal(true);

  repos = this.mockData.getPopularRepositories();

  currentYear = new Date().getFullYear();

  private routeUrl = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map(() => this.router.url)
    ),
    { initialValue: this.router.url }
  );

  activeTab = computed(() => {
    const url = this.routeUrl() ?? this.router.url;
    if (url.includes('/repositories')) return 'repositories';
    if (url.includes('/projects')) return 'projects';
    if (url.includes('/packages')) return 'packages';
    return 'overview';
  });

  ngOnInit(): void {
    this.loadUser();
    this.loadContributions();
  }

  private loadUser(): void {
    this.userLoading.set(true);
    this.github.getUser(DEFAULT_USER).subscribe((u) => {
      this.user.set(u);
      this.userLoading.set(false);
    });
  }

  private loadContributions(): void {
    this.calendarLoading.set(true);
    const currentYear = new Date().getFullYear();
    const years = [currentYear, currentYear - 1, currentYear - 2, currentYear - 3, currentYear - 4];
    this.contributionYears.set(years);
    this.selectedContributionYear.set(years[0]);
    this.fetchContributionYear(years[0]);
  }

  onContributionYearChange(year: number): void {
    this.selectedContributionYear.set(year);
    this.fetchContributionYear(year);
  }

  private fetchContributionYear(year: number): void {
    this.calendarLoading.set(true);
    const from = new Date(year, 0, 1).toISOString();
    const to = new Date(year, 11, 31, 23, 59, 59, 999).toISOString();
    this.github.getContributionCalendar(DEFAULT_USER, from, to).subscribe((cal) => {
      if (cal) {
        this.calendar.set(cal);
      } else {
        this.calendar.set(this.getMockCalendar(year));
      }
      this.calendarLoading.set(false);
    });
  }

  private getMockCalendar(year = new Date().getFullYear()): ContributionCalendar {
    const weeks: { contributionDays: { contributionCount: number; date: string; weekday: number }[] }[] = [];
    const start = new Date(year, 0, 1);
    const end = new Date(year, 11, 31);
    const startOfWeek = new Date(start);
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
    const totalDays = Math.ceil((end.getTime() - startOfWeek.getTime()) / (24 * 60 * 60 * 1000)) + 1;
    const totalWeeks = Math.ceil(totalDays / 7);
    for (let w = 0; w < totalWeeks; w++) {
      const days: { contributionCount: number; date: string; weekday: number }[] = [];
      for (let d = 0; d < 7; d++) {
        const date = new Date(startOfWeek);
        date.setDate(startOfWeek.getDate() + w * 7 + d);
        days.push({
          date: date.toISOString().slice(0, 10),
          weekday: date.getDay(),
          contributionCount: date >= start && date <= end ? Math.floor(Math.random() * 12) : 0,
        });
      }
      if (days.length) weeks.push({ contributionDays: days });
    }
    let total = 0;
    weeks.forEach((w) => w.contributionDays.forEach((d) => (total += d.contributionCount)));
    return { totalContributions: total, weeks };
  }
}
