import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-intro-screen.component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './intro-screen.component.html',
  styleUrl: './intro-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IntroScreenComponent {}
