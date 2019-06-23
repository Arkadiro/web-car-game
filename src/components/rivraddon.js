const rivraddon = {

    enableAnalytics: function () {
        console.log('SIMPLAEX CODE CHALLENGE LOG rivraddon analytics.enableAnalytics');
    },

    trackPbjsEvent: function (data, index = 1) {
        const event = { eventType: data };
        const url = 'https://jsonplaceholder.typicode.com/posts';

        try {
            fetch(url, { method: 'POST', body: JSON.stringify(event) })
                .then(function (response) {
                    return response.json();
                })
                .then(function (myJson) {
                    console.log(JSON.stringify(myJson));
                    console.log(event, index)
                });
        }
        catch (error) {
            console.log('bad request');
        }

    }
}

export {
    rivraddon
}
