export default class Animal{
    constructor(name, species){
        this.name = name
        this.species = species
        this.lastFedTime = new Date ()
    }
    feed(){
        this.lastFedTime = new Date()
    }

}