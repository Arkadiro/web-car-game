import { rivraddon } from '../components/rivraddon';

//TODO: add test to domparser

test('rivraddon.enableAnalytics', () => {
    expect(rivraddon.enableAnalytics).toBeDefined();
});

test('rivraddon.trackPbjsEvent', () => {
    expect(rivraddon.trackPbjsEvent).toBeDefined();
});

test('enableAnalytics.console.log check', () => {
    expect(rivraddon.enableAnalytics.toString()).toContain("console.log('SIMPLAEX CODE CHALLENGE LOG rivraddon analytics.enableAnalytics')");
});

test('post "eventType": "test"', async () => {
    expect.assertions(1);
    const result = await rivraddon.trackPbjsEvent('test');
    expect(result).toBe('{"eventType":"test"}')
});

test('http request fails with an error', async () => {
    try {
      await await rivraddon.trackPbjsEvent('test');
    } catch (e) {
      expect(e).toMatch('error');
    }
  });
