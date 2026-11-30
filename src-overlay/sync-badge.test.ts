import { describe, expect, it } from 'vitest';
import { isSyncOffShown, type Deck, type Track } from './overlay-logic.js';

const LOADED_TRACK: Track = {
  title: 'Title',
  artist: 'Artist',
  mix: '',
  bpm: null,
  tempo: null,
  resultingKey: '',
  keyText: '',
  trackLength: null,
};

function buildDeck(isSynced: boolean, track: Track | null = LOADED_TRACK): Deck {
  return {
    track,
    isPlaying: false,
    isLooping: false,
    isKeyLockOn: false,
    isSynced,
    onAir: false,
    elapsedTime: 0,
  };
}

describe('isSyncOffShown', () => {
  it('shows the SYNC OFF badge when the deck reports sync disengaged', () => {
    expect(isSyncOffShown(buildDeck(false))).toBe(true);
  });

  it('hides the SYNC OFF badge when the deck reports sync engaged', () => {
    expect(isSyncOffShown(buildDeck(true))).toBe(false);
  });

  it('hides the SYNC OFF badge on a deck with no track loaded', () => {
    expect(isSyncOffShown(buildDeck(false, null))).toBe(false);
  });
});
