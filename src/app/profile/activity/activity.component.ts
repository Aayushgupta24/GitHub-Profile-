import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockDataService } from '../../services/mock-data.service';

@Component({
  selector: 'app-activity',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activity.component.html',
  styleUrls: ['./activity.component.css'],
})
export class ActivityComponent {
  private mockData = inject(MockDataService);
  activityRepos = this.mockData.getActivityRepositories();
  codeReview = this.mockData.getCodeReviewStats();
  contributionActivity = this.mockData.getContributionActivity();
}
