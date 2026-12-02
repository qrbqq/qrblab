import test from 'node:test';
import assert from 'node:assert/strict';
import {siteConfig} from '../data/siteConfig';
import {isSafeExternalUrl, resolveAssetUrl, sanitizeSafeUrl} from './url';

test('resolveAssetUrl builds safe relative asset paths and blocks unsafe schemes', () => {
  assert.equal(resolveAssetUrl('images/founder-hero.mp4', './'), './images/founder-hero.mp4');
  assert.equal(resolveAssetUrl('/images/founder-portrait.png', './'), './images/founder-portrait.png');
  assert.equal(sanitizeSafeUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeSafeUrl('data:text/html,hi'), '');
  assert.equal(sanitizeSafeUrl('../secret.txt'), '');
  assert.equal(sanitizeSafeUrl('//evil.example/asset.png'), '');
});

test('siteConfig connect channels match the exact 5 official links in strict order', () => {
  const expected = [
    {id: 'x', name: 'X', href: 'https://x.com/qrbqq'},
    {id: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/qrbqq/?hl=ar'},
    {id: 'kick', name: 'Kick', href: 'https://kick.com/qrbqq'},
    {id: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/qrbqq?locale=ar_AR'},
    {id: 'tiktok', name: 'TikTok', href: 'https://www.tiktok.com/@qrbqq'},
  ];

  assert.equal(siteConfig.connect.channels.length, 5);
  siteConfig.connect.channels.forEach((channel, idx) => {
    assert.equal(channel.id, expected[idx]?.id);
    assert.equal(channel.name, expected[idx]?.name);
    assert.equal(channel.href, expected[idx]?.href);
    assert.equal(isSafeExternalUrl(channel.href), true);
  });
});
