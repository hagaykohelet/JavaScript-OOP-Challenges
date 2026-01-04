import MediaItem from "./mediaItem.js";


export default class Moovie extends MediaItem{
    constructor(title, year, genre, director, durationMinutes){
        super (title, year, genre)
        this.director = director
        this.durationMinutes = durationMinutes
    }
    getSummary(){
        return `${this.title}: 'Dune' directed by: ${this.director} ,${this.durationMinutes} minutes`
    }
}



// let moovie = new Moovie("Moovie", 2002, "action", "Denis Villeneuve", 155)

// console.log(moovie.getSummary());
