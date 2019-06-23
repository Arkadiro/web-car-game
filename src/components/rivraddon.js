import axios from "axios";

const rivraddon = {

    enableAnalytics: () => {
        console.log('SIMPLAEX CODE CHALLENGE LOG rivraddon analytics.enableAnalytics');
    },

    trackPbjsEvent: (data = 'click', index = 1) => {
        const event = JSON.stringify({ eventType: data });
        const url = 'https://tracker.simplaex-code-challenge.com';

        //TODO: uncomment to see http request working
        //const url = 'https://jsonplaceholder.typicode.com/posts';

        const response = axios.post(url, { body: event })
            .then((response) => {
                const data = response.data;
                console.log(data.body);
                //console.log(data.body, index);
                return data.body;
            })
            .catch(error => console.log(error));

        return response;
    }
}

export {
    rivraddon
}
