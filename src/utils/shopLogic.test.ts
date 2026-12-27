import test from 'node:test';
import assert from 'node:assert/strict';
import { DRINKS_MENU, GALLERY_ITEMS } from '../data/shop';
import {
  buildEnquiryMessage,
  buildWhatsAppUrl,
  filterDrinks,
  filterGallery,
  getAdjacentIndex,
  hasVerifiedPhone,
  sanitizePhoneDigits,
} from './shopLogic';

test('filterDrinks returns all items for "all" and narrows accurately by category', () => {
  assert.equal(filterDrinks(DRINKS_MENU, 'all').length, DRINKS_MENU.length);
  const limeDrinks = filterDrinks(DRINKS_MENU, 'lime');
  assert.ok(limeDrinks.length >= 3);
  assert.ok(limeDrinks.every((d) => d.category === 'lime'));
  const otherDrinks = filterDrinks(DRINKS_MENU, 'other');
  assert.ok(otherDrinks.length >= 2);
  assert.ok(otherDrinks.every((d) => d.category === 'other'));
});

test('filterGallery narrows images strictly to requested category', () => {
  assert.equal(filterGallery(GALLERY_ITEMS, 'all').length, GALLERY_ITEMS.length);
  assert.ok(filterGallery(GALLERY_ITEMS, 'shop').every((g) => g.category === 'shop'));
  assert.ok(filterGallery(GALLERY_ITEMS, 'drinks').every((g) => g.category === 'drinks'));
  assert.ok(filterGallery(GALLERY_ITEMS, 'moments').every((g) => g.category === 'moments'));
});

test('getAdjacentIndex wraps cleanly forward and backward', () => {
  assert.equal(getAdjacentIndex(0, 5, 'prev'), 4);
  assert.equal(getAdjacentIndex(4, 5, 'next'), 0);
  assert.equal(getAdjacentIndex(2, 5, 'next'), 3);
  assert.equal(getAdjacentIndex(2, 5, 'prev'), 1);
  assert.equal(getAdjacentIndex(0, 0, 'next'), 0);
});

test('phone helpers reject null, blank, and incomplete strings', () => {
  assert.equal(hasVerifiedPhone(null), false);
  assert.equal(hasVerifiedPhone(''), false);
  assert.equal(hasVerifiedPhone('12345'), false);
  assert.equal(sanitizePhoneDigits('+91 98765-43210'), '919876543210');
  assert.equal(hasVerifiedPhone('+91 98765 43210'), true);
});

test('buildEnquiryMessage and buildWhatsAppUrl format cleanly without fake numbers', () => {
  const general = buildEnquiryMessage('General Enquiry', '');
  assert.match(general, /Hello Anbu Sarbath!/);
  assert.doesNotMatch(general, /Note:/);

  const specific = buildEnquiryMessage('Lime Sarbath', 'Opening hours today?');
  assert.match(specific, /Lime Sarbath/);
  assert.match(specific, /Note: Opening hours today\?/);

  const urlNoNumber = buildWhatsAppUrl(null, specific);
  assert.ok(urlNoNumber.startsWith('https://wa.me/?text='));

  const urlWithNumber = buildWhatsAppUrl('+91 98765 43210', 'Hi');
  assert.equal(urlWithNumber, 'https://wa.me/919876543210?text=Hi');
});
