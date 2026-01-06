import Herbivor from "./classes/herbivore.js";
import Carnivore from "./classes/carnivore.js";

class Zookeeper{
    constructor(){
        this.animalsList = []
    }
    addAnimal(animal){
        this.animalsList.push(animal)
    }
    feedAll(){
        this.animalsList.forEach((enimal)=> enimal.feed())
    }
    getLastFed(name){
        let animal = this.animalsList.find((animal)=> animal.name === name)
        return animal.lastFedTime
    }
    
}

const zoo = new Zookeeper()
zoo.addAnimal(new Carnivore("simba", "lion"))
zoo.addAnimal(new Herbivor("longneck", "giraffe"))
// console.log(zoo.animalsList);
// zoo.feedAll()
// console.log(zoo.getLastFed("simba"));