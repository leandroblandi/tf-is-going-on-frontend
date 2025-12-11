import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostListPageComponent } from './post-list-page.component';

describe('PostListPageComponent', () => {
  let component: PostListPageComponent;
  let fixture: ComponentFixture<PostListPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PostListPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostListPageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
