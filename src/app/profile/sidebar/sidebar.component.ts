import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GitHubUser } from '../../models/github-user.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent {
  @Input() user: GitHubUser | null = null;
  @Input() loading = false;

  get displayName(): string {
    return this.user?.name ?? this.user?.login ?? 'User';
  }

  get bio(): string {
    if (this.user?.bio) return this.user.bio;
    return 'Director of Engineering @UptimeAI\nPython, Angular, Javascript, NodeJS, MongoDB, Influx DB, TimescaleDB, Streamsets, Kafka, AWS, Azure, HTML5, CSS.';
  }
}
