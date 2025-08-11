import {testTesting} from '../testing';

describe('test testing', () => {
  it('should run', () => {
    expect(testTesting('world')).toBe('Hello world');
  });
});
