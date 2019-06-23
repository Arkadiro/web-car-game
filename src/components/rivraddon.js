const rivraddon = {

    enableAnalytics: () => {
        console.log('SIMPLAEX CODE CHALLENGE LOG rivraddon analytics.enableAnalytics');
    },

    trackPbjsEvent: (data = 'click', index = 1) => {
        const event = { eventType: data };
        const url = 'https://jsonplaceholder.typicode.com/posts';

        try {
            fetch(url, { method: 'POST', body: JSON.stringify(event) })
                .then(function (response) {
                    return response.json();
                })
                .then(function (myJson) {
                    console.log(JSON.stringify(myJson));
                    console.log(event, index);
                    return event;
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
