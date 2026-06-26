import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuizzComponent } from './quizz.component';

describe('QuizComponent', () => {
  let component: QuizzComponent;
  let fixture: ComponentFixture<QuizzComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuizzComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuizzComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
