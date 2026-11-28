import { Injectable, signal, computed } from '@angular/core';

export interface SentenceTiming {
  id: number;
  startTime: number;
  endTime: number;
  text: string;
}

export interface StoryParagraph {
  sentences: { id: number; text: string }[];
}

export interface StoryAudioData {
  id: string;
  title: string;
  category: string;
  tribe: string;
  region: string;
  readTime: string;
  image: string;
  audioUrl: string;
  narratorName: string;
  narratorVoice: string;
  duration: number;
  moral: string;
  paragraphs: StoryParagraph[];
  sentenceTimings: SentenceTiming[];
}

@Injectable({
  providedIn: 'root'
})
export class AudioService {
  private audio?: HTMLAudioElement;

  // Catalog of stories with audio
  stories: Record<string, StoryAudioData> = {
    'ananse-wisdom': {
      id: 'ananse-wisdom',
      title: 'Anansi and the Pot of Wisdom',
      category: 'TRICKSTER TALE',
      tribe: 'Ashanti',
      region: 'Fanti-land · West Africa',
      readTime: '4 min read',
      image: 'assets/images/ananse_spider.jpg',
      audioUrl: 'assets/audio/anansi_and_the_pot_of_wisdom.mp3',
      narratorName: 'Ezinne',
      narratorVoice: 'Ezinne (West Africa · Female)',
      duration: 81,
      moral: 'Wisdom is like water in a river; it belongs to everyone and cannot be hoarded.',
      paragraphs: [
        {
          sentences: [
            { id: 0, text: 'There once lived, in Fanti-land, a man named Father Anansi.' },
            { id: 1, text: 'He possessed all the wisdom in the world.' },
            { id: 2, text: 'People came to him daily for advice and help.' }
          ]
        },
        {
          sentences: [
            { id: 3, text: 'One day the men of the country were unfortunate enough to offend Father Anansi, who immediately resolved to punish them.' },
            { id: 4, text: 'After much thought he decided that the severest penalty he could inflict would be to hide all his wisdom from them.' },
            { id: 5, text: 'He set to work at once to gather again all that he had already given.' },
            { id: 6, text: 'When he had succeeded, as he thought, in collecting it, he placed all in one great pot.' },
            { id: 7, text: 'This he carefully sealed, and determined to put it in a spot where no human being could reach it.' }
          ]
        },
        {
          sentences: [
            { id: 8, text: 'Taking the pot into the forest, Anansi tied it in front of him and tried to climb a towering palm tree, but the pot bumped his knees and he could make no progress.' },
            { id: 9, text: 'His young son, watching from the bushes, called out: \'Father, why don’t you tie the pot to your back so your hands and knees are free?\'' }
          ]
        },
        {
          sentences: [
            { id: 10, text: 'Realizing that even a child held wisdom he lacked, Anansi grew so furious that he hurled the pot down onto the forest floor.' },
            { id: 11, text: 'The pot shattered into pieces, and the trapped wisdom blew away upon the four winds, scattering across every corner of the world so that today, everyone possesses a share of wisdom.' }
          ]
        }
      ],
      sentenceTimings: [
        { id: 0, startTime: 4.34, endTime: 8.48, text: 'There once lived, in Fanti-land, a man named Father Anansi.' },
        { id: 1, startTime: 8.48, endTime: 10.94, text: 'He possessed all the wisdom in the world.' },
        { id: 2, startTime: 10.94, endTime: 14.17, text: 'People came to him daily for advice and help.' },
        { id: 3, startTime: 14.17, endTime: 20.43, text: 'One day the men of the country were unfortunate enough to offend Father Anansi, who immediately resolved to punish them.' },
        { id: 4, startTime: 20.43, endTime: 26.69, text: 'After much thought he decided that the severest penalty he could inflict would be to hide all his wisdom from them.' },
        { id: 5, startTime: 26.69, endTime: 31.01, text: 'He set to work at once to gather again all that he had already given.' },
        { id: 6, startTime: 31.01, endTime: 36.56, text: 'When he had succeeded, as he thought, in collecting it, he placed all in one great pot.' },
        { id: 7, startTime: 36.56, endTime: 41.83, text: 'This he carefully sealed, and determined to put it in a spot where no human being could reach it.' },
        { id: 8, startTime: 41.83, endTime: 50.81, text: 'Taking the pot into the forest, Anansi tied it in front of him and tried to climb a towering palm tree, but the pot bumped his knees and he could make no progress.' },
        { id: 9, startTime: 50.81, endTime: 58.59, text: 'His young son, watching from the bushes, called out: \'Father, why don’t you tie the pot to your back so your hands and knees are free?\'' },
        { id: 10, startTime: 58.59, endTime: 65.72, text: 'Realizing that even a child held wisdom he lacked, Anansi grew so furious that he hurled the pot down onto the forest floor.' },
        { id: 11, startTime: 65.72, endTime: 75.02, text: 'The pot shattered into pieces, and the trapped wisdom blew away upon the four winds, scattering across every corner of the world so that today, everyone possesses a share of wisdom.' }
      ]
    },
    'wisdom-baobab': {
      id: 'wisdom-baobab',
      title: 'The Wisdom of the Baobab',
      category: 'SACRED WISDOM',
      tribe: 'Shona / Zulu',
      region: 'Southern Africa',
      readTime: '4 min read',
      image: 'assets/images/baobab_hero.jpg',
      audioUrl: 'assets/audio/wisdom_of_the_baobab.mp3',
      narratorName: 'Luke',
      narratorVoice: 'Luke (South Africa · Male)',
      duration: 51,
      moral: 'True strength and wisdom come not from outward beauty or constant striving to be what you are not, but from quiet service, patience, and sheltering others in their deepest need.',
      paragraphs: [
        {
          sentences: [
            { text: 'Long ago, when the world was young, the Great Creator fashioned the first trees.', id: 0 },
            { text: 'Each was given a unique gift.', id: 1 },
            { text: 'The palm received tall grace, the flame tree blazed with vibrant scarlet blossoms, and the fig offered sweet nourishment to all who wandered beneath its boughs.', id: 2 }
          ]
        },
        {
          sentences: [
            { text: 'Then came the Baobab.', id: 3 },
            { text: 'Unlike the others, it was not content with what it had been given.', id: 4 },
            { text: 'It gazed upon the palm and wept for slender elegance.', id: 5 },
            { text: 'It looked at the flame tree and complained of its own plain leaves.', id: 6 },
            { text: 'Day and night, the Baobab’s complaints echoed across the savanna winds.', id: 7 }
          ]
        },
        {
          sentences: [
            { text: 'Weary of the ceaseless discontent, the Great Creator reached down from the heavens, plucked the Baobab from the earth, and planted it upside down.', id: 8 },
            { text: 'Its branches now reached into the soil, and its roots stretched upward toward the open sky.', id: 9 },
            { text: 'In silence, the Baobab learned patience, holding deep water for all living creatures through the longest droughts.', id: 10 }
          ]
        }
      ],
      sentenceTimings: [
        { id: 0, startTime: 1.8, endTime: 5.7, text: 'Long ago, when the world was young, the Great Creator fashioned the first trees.' },
        { id: 1, startTime: 5.7, endTime: 7.6, text: 'Each was given a unique gift.' },
        { id: 2, startTime: 7.6, endTime: 14.2, text: 'The palm received tall grace, the flame tree blazed with vibrant scarlet blossoms, and the fig offered sweet nourishment to all who wandered beneath its boughs.' },
        { id: 3, startTime: 14.2, endTime: 15.8, text: 'Then came the Baobab.' },
        { id: 4, startTime: 15.8, endTime: 19.0, text: 'Unlike the others, it was not content with what it had been given.' },
        { id: 5, startTime: 19.0, endTime: 21.7, text: 'It gazed upon the palm and wept for slender elegance.' },
        { id: 6, startTime: 21.7, endTime: 24.7, text: 'It looked at the flame tree and complained of its own plain leaves.' },
        { id: 7, startTime: 24.7, endTime: 28.2, text: 'Day and night, the Baobab’s complaints echoed across the savanna winds.' },
        { id: 8, startTime: 28.2, endTime: 34.6, text: 'Weary of the ceaseless discontent, the Great Creator reached down from the heavens, plucked the Baobab from the earth, and planted it upside down.' },
        { id: 9, startTime: 34.6, endTime: 38.7, text: 'Its branches now reached into the soil, and its roots stretched upward toward the open sky.' },
        { id: 10, startTime: 38.7, endTime: 43.8, text: 'In silence, the Baobab learned patience, holding deep water for all living creatures through the longest droughts.' }
      ]
    }
  };

  // Active Story selection
  activeStoryId = signal<string>('ananse-wisdom');

  activeStory = computed<StoryAudioData>(() => {
    return this.stories[this.activeStoryId()] || this.stories['ananse-wisdom'];
  });

  // Observable signals
  isPlaying = signal<boolean>(false);
  currentTime = signal<number>(0);
  duration = signal<number>(81);
  playbackRate = signal<'0.75x' | '1x' | '1.5x' | '2x'>('1x');
  currentSentenceId = signal<number>(0);
  soundscapeActive = signal<boolean>(true);

  constructor() {
    if (typeof window !== 'undefined') {
      this.initAudio();
    }
  }

  private initAudio() {
    const story = this.activeStory();
    this.audio = new Audio(story.audioUrl);
    this.audio.preload = 'auto';
    this.duration.set(story.duration);

    this.audio.addEventListener('loadedmetadata', () => {
      if (this.audio && this.audio.duration && !isNaN(this.audio.duration)) {
        this.duration.set(Math.floor(this.audio.duration));
      }
    });

    this.audio.addEventListener('timeupdate', () => {
      if (!this.audio) return;
      const cur = this.audio.currentTime;
      this.currentTime.set(cur);

      // Find matching sentence based on active story's sentence timestamps
      const timings = this.activeStory().sentenceTimings;
      for (const s of timings) {
        if (cur >= s.startTime && cur < s.endTime) {
          this.currentSentenceId.set(s.id);
          break;
        }
      }
    });

    this.audio.addEventListener('ended', () => {
      this.isPlaying.set(false);
      this.currentSentenceId.set(0);
    });

    this.audio.addEventListener('play', () => {
      this.isPlaying.set(true);
    });

    this.audio.addEventListener('pause', () => {
      this.isPlaying.set(false);
    });
  }

  setStory(storyId: string) {
    if (!this.stories[storyId]) return;
    const wasPlaying = this.isPlaying();
    if (this.audio) {
      this.audio.pause();
    }
    this.activeStoryId.set(storyId);
    const story = this.stories[storyId];
    this.duration.set(story.duration);
    this.currentTime.set(0);
    this.currentSentenceId.set(0);

    if (this.audio) {
      this.audio.src = story.audioUrl;
      this.audio.load();
      if (wasPlaying) {
        this.play();
      }
    }
  }

  play() {
    if (!this.audio) this.initAudio();
    this.audio?.play().catch(err => {
      console.warn('Autoplay prevented or audio unavailable:', err);
    });
  }

  pause() {
    this.audio?.pause();
  }

  togglePlay() {
    if (this.isPlaying()) {
      this.pause();
    } else {
      this.play();
    }
  }

  seek(seconds: number) {
    if (!this.audio) return;
    const clamped = Math.max(0, Math.min(this.duration(), seconds));
    this.audio.currentTime = clamped;
    this.currentTime.set(clamped);
  }

  seekToSentence(id: number) {
    const s = this.activeStory().sentenceTimings.find(item => item.id === id);
    if (s) {
      if (!this.audio) this.initAudio();
      if (this.audio) {
        this.audio.currentTime = s.startTime;
      }
      this.currentTime.set(s.startTime);
      this.currentSentenceId.set(id);
      if (!this.isPlaying()) {
        this.play();
      }
    }
  }

  skip(seconds: number) {
    this.seek(this.currentTime() + seconds);
  }

  setSpeed(speed: '0.75x' | '1x' | '1.5x' | '2x') {
    this.playbackRate.set(speed);
    if (this.audio) {
      const rateNum = parseFloat(speed.replace('x', ''));
      this.audio.playbackRate = rateNum;
    }
  }

  toggleSoundscape() {
    this.soundscapeActive.update(v => !v);
  }

  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  getProgressPercentage(): number {
    const d = this.duration();
    if (d === 0) return 0;
    return (this.currentTime() / d) * 100;
  }
}
