import { Component, EventEmitter, Output, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { TribeService } from '../../services/tribe.service';

export interface Tribe {
  id: string;
  name: string;
  region: string;
  country: string;
  storyCount: number;
  image: string;
  blobClass: string;
}

@Component({
  selector: 'app-tribe-selection',
  imports: [CommonModule],
  templateUrl: './tribe-selection.html',
  styleUrl: './tribe-selection.css',
})
export class TribeSelection {
  readonly auth = inject(AuthService);
  readonly tribeService = inject(TribeService);

  @Output() tribeSelected = new EventEmitter<Tribe>();
  @Output() journeyOnwards = new EventEmitter<void>();
  @Output() openMenu = new EventEmitter<void>();
  @Output() openProfile = new EventEmitter<void>();

  searchQuery = signal<string>('');
  selectedTribeId = signal<string>(this.tribeService.activeTribeId() || '');
  showLowStoryPopup = signal<boolean>(false);
  pendingLowStoryTribe = signal<Tribe | null>(null);

  tribes: Tribe[] = [
    {
      id: 'zulu',
      name: 'ZULU',
      region: 'Southern Africa',
      country: 'South Africa',
      storyCount: 18,
      image: 'assets/images/mask_zulu.jpg',
      blobClass: 'blob-zulu'
    },
    {
      id: 'yoruba',
      name: 'YORUBA',
      region: 'West Africa',
      country: 'Nigeria',
      storyCount: 24,
      image: 'assets/images/mask_yoruba.jpg',
      blobClass: 'blob-yoruba'
    },
    {
      id: 'maasai',
      name: 'MAASAI',
      region: 'East Africa',
      country: 'Kenya & Tanzania',
      storyCount: 0, // Demonstrates empty tribe state per user request
      image: 'assets/images/tribe_portrait_1.jpg',
      blobClass: 'blob-maasai'
    },
    {
      id: 'ashanti',
      name: 'ASHANTI',
      region: 'West Africa',
      country: 'Ghana',
      storyCount: 20,
      image: 'assets/images/mask_ashanti.jpg',
      blobClass: 'blob-ashanti'
    },
    {
      id: 'san',
      name: 'SAN / KHOIKHOI',
      region: 'Southern Africa',
      country: 'Botswana & Namibia',
      storyCount: 16,
      image: 'assets/images/mask_san.jpg',
      blobClass: 'blob-san'
    },
    {
      id: 'kuba',
      name: 'KUBA',
      region: 'Central Africa',
      country: 'DR Congo',
      storyCount: 14,
      image: 'assets/images/mask_kuba.jpg',
      blobClass: 'blob-kuba'
    },
    {
      id: 'tonga',
      name: 'TONGA',
      region: 'Southern Africa',
      country: 'Zambia & Zimbabwe',
      storyCount: 12,
      image: 'assets/images/mask_tonga.jpg',
      blobClass: 'blob-tonga'
    },
    {
      id: 'dogon',
      name: 'DOGON',
      region: 'West Africa',
      country: 'Mali',
      storyCount: 15,
      image: 'assets/images/mask_dogon.jpg',
      blobClass: 'blob-dogon'
    }
  ];

  filteredTribes() {
    const q = this.searchQuery().toLowerCase().trim();
    if (!q) return this.tribes;
    return this.tribes.filter(t => 
      t.name.toLowerCase().includes(q) || 
      t.region.toLowerCase().includes(q) || 
      t.country.toLowerCase().includes(q)
    );
  }

  selectTribe(tribe: Tribe) {
    // If tapping already selected tribe, toggle/deselect to General
    if (this.selectedTribeId() === tribe.id) {
      this.clearSelection();
      return;
    }

    if (tribe.storyCount < 1) {
      this.pendingLowStoryTribe.set(tribe);
      this.showLowStoryPopup.set(true);
      return;
    }

    this.applyTribeSelection(tribe);
  }

  applyTribeSelection(tribe: Tribe) {
    this.selectedTribeId.set(tribe.id);
    this.tribeService.setTribe(tribe.id);
    this.tribeSelected.emit(tribe);
    this.showLowStoryPopup.set(false);
  }

  clearSelection() {
    this.selectedTribeId.set('');
    this.tribeService.clearTribe();
    this.showLowStoryPopup.set(false);
  }

  proceedWithLowStoryTribe() {
    const tribe = this.pendingLowStoryTribe();
    if (tribe) {
      this.selectedTribeId.set(tribe.id);
      this.tribeService.setTribe(tribe.id);
      this.tribeSelected.emit(tribe);
      this.showLowStoryPopup.set(false);
    }
  }

  exploreAllTribes() {
    this.clearSelection();
    this.journeyOnwards.emit();
  }

  onSearch(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchQuery.set(target.value);
  }

  onJourneyOnwards() {
    // Ensure selected tribe in UI matches service
    if (this.selectedTribeId()) {
      this.tribeService.setTribe(this.selectedTribeId());
    }
    this.journeyOnwards.emit();
  }
}
