import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { clickEventForHref } from './tracking-clicks.ts';

describe('clickEventForHref', () => {
  it('emits click_email for mailto links', () => {
    assert.equal(clickEventForHref('mailto:gerencia@77studio.co'), 'click_email');
    assert.equal(
      clickEventForHref('mailto:gerencia@77studio.co?subject=Proyecto'),
      'click_email',
    );
  });

  it('emits click_phone for tel links and leaves other hrefs alone', () => {
    assert.equal(clickEventForHref('tel:+573148490955'), 'click_phone');
    assert.equal(clickEventForHref('https://www.77studio.co/contacto/'), null);
    assert.equal(clickEventForHref('https://api.whatsapp.com/send?phone=12029337792'), null);
    assert.equal(clickEventForHref('https://wa.me/573148490955'), null);
  });
});
