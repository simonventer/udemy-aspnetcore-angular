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

  it('should show a placeholder row until the movies arrive', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('tbody [aria-busy="true"]')).toBeTruthy();
  });

  it('should render one row per movie', async () => {
    const fixture = TestBed.createComponent(App);
    const http = TestBed.inject(HttpTestingController);

    http.expectOne((r) => r.url.startsWith('/api/movies')).flush([
      { movieId: 1, name: 'Wedding Crashers', category: 'Comedy', price: 14.5 },
      { movieId: 3, name: 'Team America', category: 'Comedy', price: 19.5 },
    ]);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('tbody tr')).toHaveLength(2);
    expect(compiled.querySelector('tbody')?.textContent).toContain('Team America');
    expect(compiled.querySelector('tbody [aria-busy="true"]')).toBeNull();
  });

  it('should say so when the catalogue is empty', async () => {
    const fixture = TestBed.createComponent(App);
    const http = TestBed.inject(HttpTestingController);

    http.expectOne((r) => r.url.startsWith('/api/movies')).flush([]);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('tbody')?.textContent).toContain('No movies found.');
  });
});
