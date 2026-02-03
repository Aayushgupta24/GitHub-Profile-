import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContributionCalendar } from '../../models/github-user.model';

type HeatmapCell = {
  date: string;
  count: number;
  level: number;
  weekIndex: number;
  dayIndex: number;
  isOutside: boolean;
  tooltip: string;
};

type MonthLabel = {
  label: string;
  weekIndex: number;
};

@Component({
  selector: 'app-contribution-heatmap',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contribution-heatmap.component.html',
  styleUrls: ['./contribution-heatmap.component.css'],
})
export class ContributionHeatmapComponent implements OnChanges {
  @Input() calendar: ContributionCalendar | null = null;
  @Input() loading = false;
  @Input() years: number[] = [];
  @Input() selectedYear = new Date().getFullYear();
  @Output() selectedYearChange = new EventEmitter<number>();

  totalContributions = 0;
  gridDays: HeatmapCell[] = [];
  monthLabels: MonthLabel[] = [];
  weekCount = 0;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['calendar'] || changes['selectedYear']) {
      if (this.calendar) {
        this.totalContributions = this.calendar.totalContributions;
      }
      this.buildHeatmap();
    }
  }

  onSelectYear(year: number): void {
    if (this.selectedYear === year) return;
    this.selectedYear = year;
    this.selectedYearChange.emit(year);
  }

  private buildHeatmap(): void {
    if (!this.calendar?.weeks?.length) {
      this.gridDays = [];
      this.monthLabels = [];
      this.weekCount = 0;
      return;
    }

    const days: { date: string; value: number }[] = [];
    const seen = new Set<string>();

    for (const week of this.calendar.weeks) {
      for (const day of week.contributionDays) {
        if (!seen.has(day.date)) {
          seen.add(day.date);
          days.push({ date: day.date, value: day.contributionCount });
        }
      }
    }

    if (days.length === 0) {
      this.gridDays = [];
      this.monthLabels = [];
      this.weekCount = 0;
      return;
    }

    const dayMap = new Map<string, number>();
    days.forEach((d) => dayMap.set(d.date, d.value));

    const year = this.selectedYear;
    const startOfYear = new Date(year, 0, 1);
    const endOfYear = new Date(year, 11, 31);

    const start = new Date(startOfYear);
    start.setDate(start.getDate() - start.getDay());
    const end = new Date(endOfYear);
    end.setDate(end.getDate() + (6 - end.getDay()));

    const allDays: HeatmapCell[] = [];
    let weekIndex = 0;
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      if (d.getDay() === 0 && d > start) weekIndex += 1;
      const dateStr = d.toISOString().slice(0, 10);
      const count = dayMap.get(dateStr) ?? 0;
      const isOutside = d < startOfYear || d > endOfYear;
      const level = this.getLevel(count);
      const tooltip = `${dateStr} • ${count} contribution${count !== 1 ? 's' : ''}`;

      allDays.push({
        date: dateStr,
        count,
        level,
        weekIndex,
        dayIndex: d.getDay(),
        isOutside,
        tooltip,
      });
    }

    this.weekCount = weekIndex + 1;
    this.gridDays = allDays;
    this.monthLabels = this.buildMonthLabels(start, year, this.weekCount);
  }

  private buildMonthLabels(start: Date, year: number, weeks: number): MonthLabel[] {
    const labels: MonthLabel[] = [];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const startMs = start.getTime();
    const dayMs = 24 * 60 * 60 * 1000;

    for (let m = 0; m < 12; m++) {
      const firstOfMonth = new Date(year, m, 1);
      const diffDays = Math.floor((firstOfMonth.getTime() - startMs) / dayMs);
      const weekIndex = Math.floor(diffDays / 7);
      if (weekIndex >= 0 && weekIndex < weeks) {
        labels.push({ label: monthNames[m], weekIndex });
      }
    }

    return labels;
  }

  private getLevel(count: number): number {
    if (count <= 0) return 0;
    if (count <= 3) return 1;
    if (count <= 6) return 2;
    if (count <= 9) return 3;
    return 4;
  }
}
