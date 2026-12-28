export const CONTACT_EMAIL = 'brainfoundationbihar@gmail.com';

export const mailto = (subject: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

// Add a full profile URL to make that icon appear in the footer.
export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/profile.php?id=61592906617460',
  x: 'https://x.com/brainfoundbihar',
  instagram: 'https://www.instagram.com/_brainfoundation/',
  linkedin: '',
};
