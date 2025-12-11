import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HeaderComponent } from './shared/components/header/header.component';
import { LoginComponent } from './auth/components/login/login.component';
import { RegisterComponent } from './auth/components/register/register.component';
import { UserDetailPageComponent } from './users/user-detail-page/user-detail-page.component';
import { PostListPageComponent } from './posts/post-list-page/post-list-page.component';

import {provideHttpClient} from '@angular/common/http';

@NgModule({
  declarations: [
    App,
    HeaderComponent,
    LoginComponent,
    RegisterComponent,
    PostListPageComponent,
    UserDetailPageComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }
