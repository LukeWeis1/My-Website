import { CommonModule } from '@angular/common';
import { Component, HostListener, OnDestroy } from '@angular/core';

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectTab {
  title: string;
  images: ProjectImage[];
}

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnDestroy {
  selectedTab = 0;
  isIOS = false;
  isWarehouseRobotPdfVisible = false;

  isLightboxOpen = false;
  lightboxTabIndex = 0;
  lightboxImageIndex = 0;

  tabs: ProjectTab[] = [
    {
      title: 'DISCOVER VR Gaze Analytics',
      images: [
        {
          src: 'assets/images/DISCOVER-SwimLanes.png',
          alt: 'DISCOVER Gaze Insights Team Swim Lanes',
          caption: 'Team Swim Lanes: Visual timeline of each learner’s focus across five clinical categories, with team coverage bars and a live time scrubber'
        },
        {
          src: 'assets/images/DISCOVER-ObjectSummary.png',
          alt: 'DISCOVER Gaze Insights Object-Level Gaze Summary',
          caption: 'Object-Level Timeline: Second-by-second breakdown of the specific medical tools and equipment a learner looked at'
        },
        {
          src: 'assets/images/DISCOVER-UploadClean.png',
          alt: 'DISCOVER Gaze Insights Upload and Cleaning Funnel',
          caption: 'Upload & Clean: Automated data cleaning summary, expert benchmark pairing, and Claude AI category matching'
        },
        {
          src: 'assets/images/DISCOVER-ReportCard.png',
          alt: 'DISCOVER Gaze Insights Learner Report Card',
          caption: 'Learner Report Card: Individual attention timeline, clinical focus metrics, and timestamped monitor checks'
        },
        {
          src: 'assets/images/DISCOVER-Transitions.png',
          alt: 'DISCOVER Gaze Insights Attention Transition Matrix',
          caption: 'Attention Transitions: Time spent in each clinical category and a heatmap showing where focus shifted next'
        }
      ]
    },
    {
      title: 'MedMimic',
      images: [
        {
          src: 'assets/images/MedMimic.png',
          alt: 'MedMimic Live Clinical Encounter',
          caption: 'Live Encounter: Real-time Gemini voice and text psychiatric interview with dynamic patient trust, unlocked disclosures, and risk assessment tools'
        },
        {
          src: 'assets/images/MedMimic-Briefing.png',
          alt: 'MedMimic Case Briefing and Intake',
          caption: 'Case Briefing: Patient intake summary, clinical objectives, and an overview of the interview, rewind, and feedback workflow'
        },
        {
          src: 'assets/images/MedMimic-CustomPatient.png',
          alt: 'MedMimic Custom Standardized Patient Generator',
          caption: 'Custom Patient Generator: Create new AI standardized patients with custom clinical presentations, temperaments, and Gemini Live voices'
        },
        {
          src: 'assets/images/MedMimic-EncounterComplete.png',
          alt: 'MedMimic Encounter Complete Summary',
          caption: 'Encounter Summary: End-of-session outcome showing final trust, unlocked disclosures, and quick options to rewind to a checkpoint or open the debrief'
        },
        {
          src: 'assets/images/MedMimic-Debrief.png',
          alt: 'MedMimic Scored Debrief and Clinical Citations',
          caption: 'Scored Debrief: Decision timeline with saved checkpoints, rubric scores, and feedback citing published clinical guidelines (SAFE-T, C-SSRS, OARS)'
        },
        {
          src: 'assets/images/MedMimic-Compare.png',
          alt: 'MedMimic Side-by-Side Checkpoint Comparison',
          caption: 'Checkpoint Comparison: Branching timeline comparing an original run against a rewound run from the same decision checkpoint side by side'
        }
      ]
    },
    {
      title: 'Personal Website',
      images: [
        {
          src: 'assets/images/PersonalWebsite.png',
          alt: 'Personal Website'
        }
      ]
    },
    {
      title: 'Autonomous Warehouse Robot',
      images: [
        {
          src: 'assets/images/WarehouseRobot.jpg',
          alt: 'Autonomous Warehouse Robot'
        }
      ]
    },
    {
      title: 'Autonomous Terrain-Navigating Sorting Robot',
      images: [
        {
          src: 'assets/images/LegoRobot.jpg',
          alt: 'Autonomous Terrain-Navigating Sorting Robot'
        }
      ]
    }
  ];

  currentImageIndex: number[] = this.tabs.map(() => 0);

  constructor() {
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
    this.isIOS = /iPad|iPhone|iPod/.test(userAgent)
      || (navigator.userAgent.includes('Macintosh') && 'ontouchend' in document);
  }

  get activeLightboxImages(): ProjectImage[] {
    return this.tabs[this.lightboxTabIndex]?.images ?? [];
  }

  get activeLightboxImage(): ProjectImage | undefined {
    return this.activeLightboxImages[this.lightboxImageIndex];
  }

  getCurrentImage(tabIndex: number): ProjectImage {
    const images = this.tabs[tabIndex]?.images ?? [];
    const idx = this.currentImageIndex[tabIndex] ?? 0;
    return images[idx] ?? images[0];
  }

  prevInlineImage(tabIndex: number, event: Event): void {
    event.stopPropagation();
    const len = this.tabs[tabIndex].images.length;
    if (len <= 1) return;
    this.currentImageIndex[tabIndex] = (this.currentImageIndex[tabIndex] - 1 + len) % len;
  }

  nextInlineImage(tabIndex: number, event: Event): void {
    event.stopPropagation();
    const len = this.tabs[tabIndex].images.length;
    if (len <= 1) return;
    this.currentImageIndex[tabIndex] = (this.currentImageIndex[tabIndex] + 1) % len;
  }

  setInlineImage(tabIndex: number, imageIndex: number, event: Event): void {
    event.stopPropagation();
    this.currentImageIndex[tabIndex] = imageIndex;
  }

  openLightbox(tabIndex: number, imageIndex?: number): void {
    this.lightboxTabIndex = tabIndex;
    this.lightboxImageIndex = imageIndex ?? this.currentImageIndex[tabIndex] ?? 0;
    this.isLightboxOpen = true;
    this.syncBodyScrollLock();
  }

  closeLightbox(): void {
    if (!this.isLightboxOpen) return;
    this.currentImageIndex[this.lightboxTabIndex] = this.lightboxImageIndex;
    this.isLightboxOpen = false;
    this.syncBodyScrollLock();
  }

  prevLightboxImage(event?: Event): void {
    event?.stopPropagation();
    const len = this.activeLightboxImages.length;
    if (len <= 1) return;
    this.lightboxImageIndex = (this.lightboxImageIndex - 1 + len) % len;
  }

  nextLightboxImage(event?: Event): void {
    event?.stopPropagation();
    const len = this.activeLightboxImages.length;
    if (len <= 1) return;
    this.lightboxImageIndex = (this.lightboxImageIndex + 1) % len;
  }

  setLightboxImage(index: number, event?: Event): void {
    event?.stopPropagation();
    this.lightboxImageIndex = index;
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (this.isLightboxOpen) {
      if (event.key === 'Escape') {
        event.preventDefault();
        this.closeLightbox();
      } else if (event.key === 'ArrowLeft' && this.activeLightboxImages.length > 1) {
        event.preventDefault();
        this.prevLightboxImage();
      } else if (event.key === 'ArrowRight' && this.activeLightboxImages.length > 1) {
        event.preventDefault();
        this.nextLightboxImage();
      }
    } else if (this.isWarehouseRobotPdfVisible && event.key === 'Escape') {
      event.preventDefault();
      this.togglePdfVisibility();
    }
  }

  togglePdfVisibility(): void {
    this.isWarehouseRobotPdfVisible = !this.isWarehouseRobotPdfVisible;
    this.syncBodyScrollLock();
  }

  private syncBodyScrollLock(): void {
    if (this.isWarehouseRobotPdfVisible || this.isLightboxOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
  }

  selectTab(index: number): void {
    this.selectedTab = index;
  }

  ngOnDestroy(): void {
    document.body.classList.remove('no-scroll');
  }
}
