import { DrinkCategory, DrinkItem, GalleryCategory, GalleryItem } from '../data/shop';

export function filterDrinks(items: DrinkItem[], category: DrinkCategory): DrinkItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function filterGallery(items: GalleryItem[], category: GalleryCategory): GalleryItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function getAdjacentIndex(
  currentIndex: number,
  total: number,
  direction: 'prev' | 'next'
): number {
  if (total <= 0) {
    return 0;
  }
  const normalized = ((currentIndex % total) + total) % total;
  if (direction === 'next') {
    return (normalized + 1) % total;
  }
  return (normalized - 1 + total) % total;
}

export function sanitizePhoneDigits(phone: string | null | undefined): string | null {
  if (!phone) {
    return null;
  }
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 ? digits : null;
}

export function hasVerifiedPhone(phone: string | null | undefined): boolean {
  return sanitizePhoneDigits(phone) !== null;
}

export function buildEnquiryMessage(selectedDrink: string, customNote: string): string {
  const cleanDrink = selectedDrink.trim();
  const cleanNote = customNote.trim();

  const intro =
    cleanDrink && cleanDrink !== 'General Enquiry'
      ? `Hello Anbu Sarbath! I would like to enquire about ${cleanDrink} and current pricing at your Kallakurichi shop.`
      : 'Hello Anbu Sarbath! I would like to enquire about your available refreshing drinks and pricing at your Kallakurichi shop.';

  if (cleanNote) {
    return `${intro}\n\nNote: ${cleanNote}`;
  }
  return intro;
}

export function buildWhatsAppUrl(
  whatsappNumber: string | null | undefined,
  message: string
): string {
  const digits = sanitizePhoneDigits(whatsappNumber);
  const encoded = encodeURIComponent(message.trim());
  if (digits) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
