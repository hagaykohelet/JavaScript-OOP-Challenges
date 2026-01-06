import Animal from "./animal.js";

export default class Herbivor extends Animal{
    feed(){
        console.log(`feeding herbivor ${this.species} - veggies served`);
    }
}