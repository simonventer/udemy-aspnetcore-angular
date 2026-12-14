import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Web Development with ASP.NET Core and Angular',
    );
  });

  it('should show a placeholder row until the movie arrives', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('tbody [aria-busy="true"]')).toBeTruthy();
  });

  it('should render the movie row once the request completes', async () => {
    const fixture = TestBed.createComponent(App);
    const http = TestBed.inject(HttpTestingController);

    http.expectOne('/api/movies/3').flush({
      movieId: 3,
      name: 'Team America',
      category: 'Comedy',
      description: 'Broadway actor Gary Johnston is recruited',
      price: 19.5,
    });
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const cells = Array.from(compiled.querySelectorAll('tbody td')).map((c) => c.textContent?.trim());
    expect(cells).toContain('Team America');
    expect(cells).toContain('$19.50');
    expect(compiled.querySelector('tbody [aria-busy="true"]')).toBeNull();
  });
});
