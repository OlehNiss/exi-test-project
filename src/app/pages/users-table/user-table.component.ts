import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UsersListComponent } from '../../shared/components/users-list/users-list.component';
import { UsersSearchComponent } from '../../shared/components/users-search/users-search.component';
import { UsersGenderFilterComponent } from '../../shared/components/users-gender-filter/users-gender-filter.component';
import { ApiService } from '../../shared/services/api.service';
import { HttpClientModule } from '@angular/common/http';
import { UsersStore } from 'src/app/shared/store/users.store';

@Component({
  selector: 'app-user-table.component',
  standalone: true,
  imports: [
    CommonModule,
    UsersGenderFilterComponent,
    UsersSearchComponent,
    UsersListComponent,
    // HttpClientModule,
  ],
  providers: [UsersStore],
  templateUrl: './user-table.component.html',
  styleUrl: './user-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersTableComponent {
  store = inject(UsersStore);

  ngOnInit(): void {
    this.store.getUserList();
  }

  openUserDetailsEvent(userId: number) {
    console.log(userId);
  }
}
