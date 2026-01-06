import Animal from "./animal.js";

export default class Carnivore extends Animal {
    
    feed(){
        console.log(`feeding carnivore ${this.species} - meat served`);
    }
}