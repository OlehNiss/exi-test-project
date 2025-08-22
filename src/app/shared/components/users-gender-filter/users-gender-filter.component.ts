import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-users-gender-filter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users-gender-filter.component.html',
  styleUrl: './users-gender-filter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersGenderFilterComponent {}
