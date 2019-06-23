import { rivraddon } from './components/rivraddon';
import domAddTags from './components/domparser';
import { rivrAnalyticsSetup, enableAnalytics } from './components/rivr-analytics'

//add rivraddon methods to global window
window.rivraddon = rivraddon;

//add tags to DOM evements 
domAddTags();

//authorize (userID, token) 
const rivrSetup = new rivrAnalyticsSetup(111, '#ffffff') 

//Fire rivrAnalytics!!!!
enableAnalytics(rivrSetup);
