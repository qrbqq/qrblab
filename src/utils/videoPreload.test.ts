import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DISPATCH_VIDEO_PRELOAD_MARGIN,
  isHeroVideoFrameReady,
  resolveSmartVideoSrc,
} from './videoPreload';

test('isHeroVideoFrameReady returns true only once HAVE_CURRENT_DATA (readyState >= 2) is reached', () => {
  assert.equal(isHeroVideoFrameReady(0), false);
  assert.equal(isHeroVideoFrameReady(1), false);
  assert.equal(isHeroVideoFrameReady(2), true);
  assert.equal(isHeroVideoFrameReady(3), true);
  assert.equal(isHeroVideoFrameReady(4), true);
  assert.equal(isHeroVideoFrameReady(Number.NaN), false);
});

test('resolveSmartVideoSrc withholds video src until card enters viewport proximity', () => {
  assert.equal(resolveSmartVideoSrc('./images/demo.mp4', false), undefined);
  assert.equal(resolveSmartVideoSrc('./images/demo.mp4', true), './images/demo.mp4');
  assert.equal(resolveSmartVideoSrc('   ', true), undefined);
});

test('DISPATCH_VIDEO_PRELOAD_MARGIN configures generous pre-viewport buffering window', () => {
  assert.equal(DISPATCH_VIDEO_PRELOAD_MARGIN, '400px 0px');
});
