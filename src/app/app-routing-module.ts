import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {LoginComponent} from './auth/components/login/login.component';
import {PostListPageComponent} from './posts/post-list-page/post-list-page.component';
import {RegisterComponent} from './auth/components/register/register.component';
import {UserDetailPageComponent} from './users/user-detail-page/user-detail-page.component';

const routes: Routes = [
  {
    path: "",
    component: LoginComponent
  },
  {
    path: "login",
    component: LoginComponent
  },
  {
    path: "register",
    component: RegisterComponent
  },
  {
    path: "feed",
    component: PostListPageComponent
  },
  {
    path: "users/:id",
    component: UserDetailPageComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
