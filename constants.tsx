
import { ATFeature, ATTool } from './types';

export const AT_FEATURES: ATFeature[] = [
  { id: 'vocab_support', name: 'Vocabulary Support', category: 'Vocabulary', description: 'Dictionaries, picture symbols, word banks.' },
  { id: 'format_text', name: 'Format Text', category: 'Visual', description: 'Change font, size, spacing, color.' },
  { id: 'format_bg', name: 'Format Background', category: 'Visual', description: 'Change background color, high contrast.' },
  { id: 'visual_attention', name: 'Draw Visual Attention', category: 'Visual', description: 'Highlighting, screen masking, line tracking.' },
  { id: 'text_to_speech', name: 'Text to Speech (TTS)', category: 'Auditory', description: 'Reading text aloud with computer voice.' },
  { id: 'audio_format', name: 'Audio Format', category: 'Auditory', description: 'Human recorded audio or pre-recorded audiobooks.' },
  { id: 'comprehension_support', name: 'Comprehension Support', category: 'Comprehension', description: 'Summarization, main point extraction, scaffolding.' },
];

export const AT_TOOLS: ATTool[] = [
  { name: 'Snap&Read', platform: ['Chrome', 'iOS', 'Windows'], features: ['vocab_support', 'format_text', 'text_to_speech', 'comprehension_support'], pricing: 'Paid/Subscription' },
  { name: 'Kurzweil 3000', platform: ['Web', 'Windows', 'Mac'], features: ['vocab_support', 'format_text', 'text_to_speech', 'visual_attention'], pricing: 'Paid/Subscription' },
  { name: 'Immersive Reader', platform: ['Web', 'Microsoft', 'iOS'], features: ['format_text', 'format_bg', 'text_to_speech', 'vocab_support'], pricing: 'Free (with Microsoft tools)' },
  { name: 'Capti Voice', platform: ['iOS', 'Chrome'], features: ['text_to_speech', 'format_text', 'audio_format'], pricing: 'Freemium' },
  { name: 'Dolphin EasyReader', platform: ['iOS', 'Android'], features: ['format_text', 'text_to_speech', 'audio_format'], pricing: 'Free' },
  { name: 'Seeing AI', platform: ['iOS', 'Android'], features: ['text_to_speech', 'visual_attention'], pricing: 'Free' },
  { name: 'Speechify', platform: ['iOS', 'Android', 'Chrome'], features: ['text_to_speech', 'audio_format'], pricing: 'Paid' },
];

// Simplified mapping logic based on PDF Page 18
// Maps Question Keys to recommended Feature IDs
export const FEATURE_MAPPING = {
  teacher: {
    1: ['text_to_speech'], // Reading takes longer
    5: ['format_text', 'format_bg'], // Visual/Physical impairment
    6: ['visual_attention'], // Loses place
    8: ['visual_attention'], // Skips words
    12: ['vocab_support'], // Struggles with vocabulary
  },
  parent: {
    1: ['text_to_speech', 'audio_format'], // Understands better if read to
    2: ['visual_attention'], // Loses place
  },
  learner: {
    8: ['text_to_speech'], // Likes computer voice
    13: ['visual_attention'], // Uses finger/guide
  }
};
