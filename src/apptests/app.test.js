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

it('rivraddon.trackPbjsEvent post request', () => {
    expect(rivraddon.enableAnalytics.toString()).toContain("console.log('SIMPLAEX CODE CHALLENGE LOG rivraddon analytics.enableAnalytics')");
});


test('works with promises', () => {
    rivraddon.trackPbjsEvent()
        .then(data => {
            expect(data).toEqual('101')
        })
});

test('works with promises', () => {
    rivraddon.test()
        .then(data => {
            expect(data).toEqual('1')
        })
});
