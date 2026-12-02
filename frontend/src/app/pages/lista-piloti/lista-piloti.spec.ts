import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaPiloti } from './lista-piloti';

describe('ListaPiloti', () => {
  let component: ListaPiloti;
  let fixture: ComponentFixture<ListaPiloti>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaPiloti],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaPiloti);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
