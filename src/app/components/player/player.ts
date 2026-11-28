import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../services/audio.service';

@Component({
  selector: 'app-player',
  imports: [CommonModule],
  templateUrl: './player.html',
  styleUrl: './player.css',
})
export class Player {
  readonly audioService = inject(AudioService);

  @Output() back = new EventEmitter<void>();
  @Output() readStory = new EventEmitter<void>();

  speeds: ('0.75x' | '1x' | '1.5x' | '2x')[] = ['0.75x', '1x', '1.5x', '2x'];

  selectStory(storyId: string) {
    this.audioService.setStory(storyId);
  }

  togglePlay() {
    this.audioService.togglePlay();
  }

  skipBackward(seconds = 15) {
    this.audioService.skip(-seconds);
  }

  skipForward(seconds = 15) {
    this.audioService.skip(seconds);
  }

  cycleSpeed() {
    const currentIndex = this.speeds.indexOf(this.audioService.playbackRate());
    const nextIndex = (currentIndex + 1) % this.speeds.length;
    this.audioService.setSpeed(this.speeds[nextIndex]);
  }

  onSeek(event: Event) {
    const input = event.target as HTMLInputElement;
    this.audioService.seek(Number(input.value));
  }

  toggleSoundscape() {
    this.audioService.toggleSoundscape();
  }

  onBack() {
    this.back.emit();
  }

  onReadStory() {
    this.readStory.emit();
  }
}
