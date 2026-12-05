import { CommonModule } from '@angular/common';
import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, HostListener, QueryList, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent implements AfterViewInit {
  experienceCards = [
    {
      title: 'Software Developer Co-op',
      subtitle: 'London Computer Systems',
      dates: [
        'May 2025 - August 2025',
        'January 2026 - May 2026',
        'August 2026 - December 2026'
      ],
      image: 'assets/images/LCS.jpg',
      details: [
        'Delivered end-to-end features for Rent Manager Express from product analyst specifications by translating Zeplin mockups into responsive Angular frontends and developing ASP.NET Core APIs with custom SQL queries',
        'Improved application performance and maintainability by refactoring and optimizing Angular front-end components along with corresponding C# backend controllers and providers, reducing redundant API calls while leveraging existing business logic',
        'Troubleshot and resolved complex full-stack bugs, ensuring seamless feature parity with legacy platforms and improving overall application stability'
      ],
      flipped: false,
      heights: { frontHeight: 0, backHeight: 0, maxHeight: 0 }
    },
    {
      title: 'Software QA Co-op',
      subtitle: 'London Computer Systems',
      dates: ['August 2024 - January 2025'],
      image: 'assets/images/LCS.jpg',
      details: [
        'Reported 130+ bugs and defects, improving software quality and stability.',
        'Wrote 110+ test plans in Xray for Jira, streamlining test coverage and execution.',
        'Developed front-end features in Angular and contributed to back-end development in C#.',
        'Utilized Insomnia for API testing and validation of endpoint functionality.',
        'Conducted bi-weekly website testing to ensure functionality and performance.',
        'Collaborated with a team of 3 QAs and 10+ developers to efficiently find and resolve defects.'
      ],
      flipped: false,
      heights: { frontHeight: 0, backHeight: 0, maxHeight: 0 }
    },
    {
      title: 'Games Supervisor',
      subtitle: 'Kings Island',
      dates: ['May 2023 - November 2024'],
      image: 'assets/images/KingsIsland.webp',
      details: [
        'Collaborated on a team to supervise 50+ associates consecutively',
        'Processed associate counseling and job terminations and informed associates of those decisions',
        'Led 50+ associates to elevate salesmanship skills and delivered targeted written feedback to 15+ associates',
        'Cooperated with a team of 4 to plan and run 5 associate events in the 2023 season',
        'Conducted interviews and processed 25+ newly hired associates, taught training class to 50+ new associates in 2023'
      ],
      flipped: false,
      heights: { frontHeight: 0, backHeight: 0, maxHeight: 0 }
    }
  ];

  @ViewChildren('frontContent') frontContents!: QueryList<ElementRef>;
  @ViewChildren('backContent') backContents!: QueryList<ElementRef>;

  private observers: MutationObserver[] = [];

  private debouncedCalculate = this.debounce(() => this.calculateHeights(), 50);

  constructor(private cdr: ChangeDetectorRef) { }

  ngAfterViewInit() {
    const elementsToObserve = [
      ...this.frontContents.toArray(),
      ...this.backContents.toArray()
    ];

    elementsToObserve.forEach(elementRef => {
      const observer = new MutationObserver(() => {

        this.debouncedCalculate();
      });

      observer.observe(elementRef.nativeElement, {
        childList: true,
        subtree: true,
        characterData: true
      });

      this.observers.push(observer);
    });
    setTimeout(() => this.debouncedCalculate(), 100);
  }

  ngOnDestroy() {
    this.observers.forEach(observer => observer.disconnect());
  }

  @HostListener('window:resize')
  onResize() {
    this.debouncedCalculate();
  }

  calculateHeights() {

    this.experienceCards.forEach(card => card.heights.maxHeight = 0);

    this.cdr.detectChanges();

    requestAnimationFrame(() => {
      let overallMaxHeight = 0;

      this.backContents.forEach((backEl, index) => {
        const frontEl = this.frontContents.get(index);
        if (frontEl) {
          const frontHeight = frontEl.nativeElement.scrollHeight;
          const backHeight = backEl.nativeElement.scrollHeight;
          const cardMaxHeight = Math.max(frontHeight, backHeight);

          if (cardMaxHeight > overallMaxHeight) {
            overallMaxHeight = cardMaxHeight;
          }
        }
      });

      if (overallMaxHeight > 0) {

        const finalHeight = overallMaxHeight + 60;
        this.experienceCards.forEach(card => {
          card.heights.maxHeight = finalHeight;
        });
        this.cdr.detectChanges();
      }

      if (this.observers.length > 0) {
        this.observers.forEach(observer => observer.disconnect());
        this.observers = [];
      }
    });
  }

  flipCard(card: any) {
    card.flipped = !card.flipped;
  }

  private debounce(func: Function, delay: number) {
    let timeoutId: any;
    return (...args: any[]) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func.apply(this, args);
      }, delay);
    };
  }
}
