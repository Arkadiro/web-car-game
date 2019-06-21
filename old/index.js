import {Clients} from './first';
import {show, add} from './methods';
import {getCars} from './components/app'
import * as _ from 'lodash';

const clients = new Clients();

const clientsArr = Object.values(clients);

const app = document.getElementById('app');
clientsArr.forEach(element => {
  app.innerHTML += `<h3>${_.toUpper(element.name)} <span>${element.tel}</span></h3>`
});

let h3 = document.getElementsByTagName('h3');
show(h3[h3.length-1]);
app.insertAdjacentHTML('afterend', getCars());

const result = add(7, 5);
show(result);

