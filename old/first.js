import {Client} from './second';

export class Clients {
  constructor(){
    this.john = new Client(1, 'John', 777);
    this.mary = new Client(2, 'Mary', 333);
  }
}
