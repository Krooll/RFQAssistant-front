import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { ProjectMetrics } from './project-metrics';
import { TranslateService } from '@ngx-translate/core';

describe('ProjectMetrics', () => {
  let component: ProjectMetrics;
  let fixture: ComponentFixture<ProjectMetrics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectMetrics],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectMetrics);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
