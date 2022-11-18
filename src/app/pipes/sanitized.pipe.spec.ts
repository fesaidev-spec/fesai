import { SanitizedPipe } from './sanitized.pipe';

describe('SanitizedPipe', () => {
  it('create an instance', () => {
    const pipe = new SanitizedPipe();
    expect(pipe).toBeTruthy();
  });
});
