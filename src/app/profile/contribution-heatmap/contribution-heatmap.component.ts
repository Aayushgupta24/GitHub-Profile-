import { Component, Input, OnChanges, SimpleChanges, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxEchartsDirective, provideEcharts } from 'ngx-echarts';
import { EChartsOption } from 'echarts';
import { ContributionCalendar } from '../../models/github-user.model';

@Component({
  selector: 'app-contribution-heatmap',
  standalone: true,
  imports: [CommonModule, NgxEchartsDirective],
  providers: [provideEcharts()],
  templateUrl: './contribution-heatmap.component.html',
  styleUrls: ['./contribution-heatmap.component.css'],
})
export class ContributionHeatmapComponent implements OnChanges, AfterViewInit {
  @Input() calendar: ContributionCalendar | null = null;
  @Input() loading = false;
  chartOption: EChartsOption | null = null;
  totalContributions = 0;
  years: number[] = [];
  selectedYear = new Date().getFullYear();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['calendar'] && this.calendar) {
      this.totalContributions = this.calendar.totalContributions;
      this.buildHeatmap();
    }
  }

  ngAfterViewInit(): void {
    if (this.calendar) this.buildHeatmap();
  }

  private buildHeatmap(): void {
    if (!this.calendar?.weeks?.length) return;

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

    if (days.length === 0) return;

    days.sort((a, b) => a.date.localeCompare(b.date));
    const minDate = days[0].date;
    const maxDate = days[days.length - 1].date;
    const dayMap = new Map<string, number>();
    days.forEach((d) => dayMap.set(d.date, d.value));

    const start = new Date(minDate);
    const end = new Date(maxDate);
    const allDates: string[] = [];
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      allDates.push(d.toISOString().slice(0, 10));
    }

    const weekCount = 7;
    const maxWeeks = Math.ceil(allDates.length / 7) || 1;
    const data: [number, number, number][] = [];
    for (let i = 0; i < allDates.length; i++) {
      const date = allDates[i];
      const value = dayMap.get(date) ?? 0;
      const week = Math.floor(i / weekCount);
      const day = i % weekCount;
      data.push([day, maxWeeks - 1 - week, value]);
    }

    const maxVal = Math.max(...days.map((d) => d.value), 1);

    this.chartOption = {
      tooltip: {
        formatter: (params: unknown) => {
          const p = params as { data: [number, number, number] };
          const [dayIdx, weekIdx, v] = p.data;
          const week = maxWeeks - 1 - weekIdx;
          const idx = week * 7 + dayIdx;
          const date = allDates[idx] ?? '';
          return `${date}<br/>${v} contribution${v !== 1 ? 's' : ''}`;
        },
      },
      grid: { left: 24, right: 24, top: 12, bottom: 24, containLabel: false },
      xAxis: {
        type: 'category',
        data: ['Mon', '', 'Wed', '', 'Fri', '', 'Sun'],
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#656d76', fontSize: 10 },
        splitLine: { show: false },
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: Array.from({ length: maxWeeks }, (_, i) => (maxWeeks - 1 - i).toString()),
        show: false,
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { show: false },
      },
      visualMap: {
        min: 0,
        max: maxVal,
        show: false,
        inRange: {
          color: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
        },
      },
      series: [
        {
          type: 'heatmap',
          data: data,
          itemStyle: { borderColor: '#fff', borderWidth: 1 },
          emphasis: { itemStyle: { borderColor: '#1f2328', borderWidth: 1 } },
        },
      ],
    };

    const yearSet = new Set<number>();
    days.forEach((d) => yearSet.add(parseInt(d.date.slice(0, 4), 10)));
    this.years = Array.from(yearSet).sort((a, b) => b - a);
    if (this.years.length && !this.years.includes(this.selectedYear)) {
      this.selectedYear = this.years[0];
    }
  }
}
