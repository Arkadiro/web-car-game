import '../assets/prebid';

//TODO: -add bannersIds and siteCategories (analytics needs)

class rivrAnalyticsSetup {
    constructor(
        testChallengeClientId,
        testChallengeauthToken,
        bannersIds = [],
        siteCategories = []

    ) {
        this.provider = 'rivr';
        this.options = {
            clientID: testChallengeClientId,
            authToken: testChallengeauthToken,
            bannersIds,
            siteCategories
        }
    }
};

const enableAnalytics = (rivrSetup) => {
    pbjs.que.push(function () {
        pbjs.enableAnalytics(
            rivrSetup
        );
    });
}

export {
    rivrAnalyticsSetup,
    enableAnalytics
}