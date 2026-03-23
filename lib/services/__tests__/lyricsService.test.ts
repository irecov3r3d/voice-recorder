import { LyricsService } from '../lyricsService';

describe('LyricsService', () => {
  describe('parseLyrics', () => {
    it('should correctly parse lyrics with section markers', () => {
      const text = '[Verse 1]\nLine 1\nLine 2\n\n[Chorus]\nChorus line 1\nChorus line 2';
      const sections = LyricsService.parseLyrics(text);

      expect(sections).toHaveLength(2);
      expect(sections[0].type).toBe('verse');
      expect(sections[0].text).toBe('Line 1\nLine 2');
      expect(sections[1].type).toBe('chorus');
      expect(sections[1].text).toBe('Chorus line 1\nChorus line 2');
    });

    it('should default to verse if no section marker is present', () => {
      const text = 'Just some random lyrics\nwithout markers';
      const sections = LyricsService.parseLyrics(text);

      expect(sections).toHaveLength(1);
      expect(sections[0].type).toBe('verse');
      expect(sections[0].text).toBe('Just some random lyrics\nwithout markers');
    });

    it('should handle multiple section markers of the same type', () => {
      const text = '[Chorus]\nC1\n[Verse]\nV1\n[Chorus]\nC2';
      const sections = LyricsService.parseLyrics(text);

      expect(sections).toHaveLength(3);
      expect(sections[0].type).toBe('chorus');
      expect(sections[2].type).toBe('chorus');
    });
  });

  describe('analyzeRhymeScheme', () => {
    it('should identify simple AABB rhyme scheme', () => {
      // Mocking rhyme check is hard without internal state control, but let's test based on current implementation
      // Current implementation checks if endings match (last 2 chars)
      const lyrics = 'cat\nhat\ndog\nlog';
      const scheme = LyricsService.analyzeRhymeScheme(lyrics);
      expect(scheme).toBe('AABB');
    });

    it('should identify simple ABAB rhyme scheme', () => {
      const lyrics = 'cat\ndog\nhat\nlog';
      const scheme = LyricsService.analyzeRhymeScheme(lyrics);
      expect(scheme).toBe('ABAB');
    });
  });
});
