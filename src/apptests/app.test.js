import { rivraddon } from '../components/rivraddon';

it('rivraddon.enableAnalytics', () => {
    expect(rivraddon.enableAnalytics).toBeDefined();
});

it('rivraddon.trackPbjsEvent', () => {
    expect(rivraddon.trackPbjsEvent).toBeDefined();
});

it('enableAnalytics.console.log check', () => {
    expect(rivraddon.enableAnalytics.toString()).toContain("console.log('SIMPLAEX CODE CHALLENGE LOG rivraddon analytics.enableAnalytics')");
});


