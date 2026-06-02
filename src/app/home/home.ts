import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatTableModule } from '@angular/material/table';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatBottomSheet, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatListModule } from '@angular/material/list';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';

interface Destination {
  id: number;
  name: string;
  country: string;
  image: string;
  description: string;
  price: number;
  rating: number;
  reviews: number;
}

interface Package {
  id: number;
  title: string;
  duration: string;
  price: number;
  image: string;
  description: string;
  destinations: string[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatMenuModule,
    MatDividerModule,
    MatTableModule,
    MatDialogModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatProgressBarModule,
    MatBottomSheetModule,
    MatTooltipModule,
    MatListModule,
    MatInputModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    FormsModule,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('slideIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-30px)' }),
        animate('800ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ])
  ]
})
export class HomeComponent implements OnInit {
  @ViewChild('packageDialogTemplate') packageDialogTemplate?: TemplateRef<unknown>;
  @ViewChild('bottomSheetTemplate') bottomSheetTemplate?: TemplateRef<unknown>;

  destinations: Destination[] = [
    {
      id: 1,
      name: 'Bali',
      country: 'Indonesia',
      image: 'https://images.unsplash.com/photo-1537225228614-b19960ecc935?w=500&h=400&fit=crop',
      description: 'Tropical paradise with beautiful beaches and rich culture',
      price: 1299,
      rating: 4.8,
      reviews: 2145
    },
    {
      id: 2,
      name: 'Paris',
      country: 'France',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&h=400&fit=crop',
      description: 'The city of love, art, and unforgettable memories',
      price: 1899,
      rating: 4.9,
      reviews: 3421
    },
    {
      id: 3,
      name: 'Tokyo',
      country: 'Japan',
      image: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=500&h=400&fit=crop',
      description: 'Modern metropolis with ancient temples and vibrant streets',
      price: 1599,
      rating: 4.7,
      reviews: 2876
    },
    {
      id: 4,
      name: 'New York',
      country: 'USA',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=500&h=400&fit=crop',
      description: 'The city that never sleeps with endless entertainment',
      price: 1499,
      rating: 4.6,
      reviews: 5234
    },
    {
      id: 5,
      name: 'Dubai',
      country: 'UAE',
      image: 'https://images.unsplash.com/photo-1512453327778-f52ecb158c4d?w=500&h=400&fit=crop',
      description: 'Luxury destination with stunning architecture and shopping',
      price: 1699,
      rating: 4.7,
      reviews: 1892
    },
    {
      id: 6,
      name: 'Barcelona',
      country: 'Spain',
      image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=500&h=400&fit=crop',
      description: 'Vibrant city with Gaudí architecture and Mediterranean coast',
      price: 1399,
      rating: 4.8,
      reviews: 2654
    }
  ];

  travelPackages: Package[] = [
    {
      id: 1,
      title: 'Southeast Asia Explorer',
      duration: '14 Days',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=300&fit=crop',
      description: 'Explore temples, beaches, and vibrant cultures',
      destinations: ['Bangkok', 'Siem Reap', 'Bali']
    },
    {
      id: 2,
      title: 'European Grand Tour',
      duration: '21 Days',
      price: 3999,
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=300&fit=crop',
      description: 'Visit iconic European cities and landmarks',
      destinations: ['Paris', 'Rome', 'Barcelona', 'Vienna']
    },
    {
      id: 3,
      title: 'Japan Cultural Journey',
      duration: '10 Days',
      price: 2199,
      image: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=500&h=300&fit=crop',
      description: 'Discover ancient temples and modern Tokyo',
      destinations: ['Tokyo', 'Kyoto', 'Osaka']
    },
    {
      id: 4,
      title: 'Caribbean Getaway',
      duration: '7 Days',
      price: 1899,
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=300&fit=crop',
      description: 'Relax on pristine beaches and enjoy tropical paradise',
      destinations: ['Jamaica', 'Turks & Caicos', 'Bahamas']
    }
  ];

  searchFilters = {
    destination: '',
    checkIn: null,
    checkOut: null,
    travelers: 1
  };

  displayedColumns: Array<keyof Destination> = ['name', 'country', 'price', 'rating'];
  tableDestinations: Destination[] = [];
  isLoadingRecommendations = false;
  bookingProgress = 0;
  showProgressBar = false;

  constructor(
    private readonly dialog: MatDialog,
    private readonly snackBar: MatSnackBar,
    private readonly bottomSheet: MatBottomSheet
  ) {}

  ngOnInit(): void {
    this.tableDestinations = this.destinations.slice(0, 4);
  }

  onSearch(): void {
    console.log('Search filters:', this.searchFilters);
    // Implement search functionality
  }

  onDestinationSelect(destination: Destination): void {
    console.log('Selected destination:', destination);
  }

  onPackageSelect(pkg: Package): void {
    console.log('Selected package:', pkg);
  }

  openDialogExample(): void {
    if (!this.packageDialogTemplate) {
      return;
    }

    this.dialog.open(this.packageDialogTemplate, { width: '420px' });
  }

  showSnackBarExample(): void {
    this.snackBar.open('Trip added to your shortlist.', 'Undo', {
      duration: 3000
    });
  }

  toggleLoadingExample(): void {
    if (this.isLoadingRecommendations) {
      return;
    }

    this.isLoadingRecommendations = true;
    setTimeout(() => {
      this.isLoadingRecommendations = false;
      this.snackBar.open('Fresh travel deals loaded.', 'Great', {
        duration: 2500
      });
    }, 1500);
  }

  startBookingProgress(): void {
    if (this.showProgressBar) {
      return;
    }

    this.showProgressBar = true;
    this.bookingProgress = 0;

    const progressInterval = setInterval(() => {
      if (this.bookingProgress >= 100) {
        clearInterval(progressInterval);
        this.showProgressBar = false;
        this.snackBar.open('✓ Booking confirmed!', 'View Confirmation', {
          duration: 3000
        });
      } else {
        this.bookingProgress += Math.random() * 40;
      }
    }, 300);
  }

  openBottomSheetExample(): void {
    if (!this.bottomSheetTemplate) {
      return;
    }

    this.bottomSheet.open(this.bottomSheetTemplate);
  }
}

