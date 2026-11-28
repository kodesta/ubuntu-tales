import { Component, EventEmitter, Output, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../services/audio.service';

@Component({
  selector: 'app-read-mode',
  imports: [CommonModule],
  templateUrl: './read-mode.html',
  styleUrl: './read-mode.css',
})
export class ReadMode {
  readonly audioService = inject(AudioService);

  @Output() back = new EventEmitter<void>();
  @Output() openFullPlayer = new EventEmitter<void>();
  @Output() storyFinished = new EventEmitter<void>();

  // State
  fontSize = signal<'sm' | 'md' | 'lg'>('md');
  isBookmarked = signal<boolean>(false);

  togglePlay() {
    this.audioService.togglePlay();
  }

  toggleBookmark() {
    this.isBookmarked.update(v => !v);
  }

  selectSentence(id: number) {
    this.audioService.seekToSentence(id);
  }

  selectStory(storyId: string) {
    this.audioService.setStory(storyId);
  }

  cycleFontSize() {
    const current = this.fontSize();
    if (current === 'sm') this.fontSize.set('md');
    else if (current === 'md') this.fontSize.set('lg');
    else this.fontSize.set('sm');
  }

  onBack() {
    this.back.emit();
  }

  onExpandPlayer() {
    this.openFullPlayer.emit();
  }

  onFinishStory() {
    this.storyFinished.emit();
  }
}
