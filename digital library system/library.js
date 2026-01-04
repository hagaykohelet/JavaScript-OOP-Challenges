import Book from "./classes/book.js";
import Moovie from "./classes/movie.js";


class Library {
    constructor() {
        this.items = []
    }
    addItem(item){
        this.items.push(item)
    }
    search(term){
        return this.items.filter(item =>item.title === term )
    }
    listByGenre(genre){
        return this.items.filter(item => item.genre === genre)
    }
}

// const lib = new Library();
// lib.addItem(new Book("Dune",2020,"Sci-Fi", "Frank Herbert",  412));
// lib.addItem(new Moovie("Dune",2002,'Sci-Fi',"Denis Villeneuve",155))
// console.log(lib.search("Dune"));
// console.log(lib.listByGenre("Sci-Fi"));