import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Repository } from '../../models/repository.model';

@Component({
  selector: 'app-popular-repos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './popular-repos.component.html',
  styleUrls: ['./popular-repos.component.css'],
})
export class PopularReposComponent {
  @Input() repos: Repository[] = [];
}
