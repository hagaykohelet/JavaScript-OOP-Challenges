import MediaItem from "./mediaItem.js";

export default class Book extends MediaItem{
    constructor(title, year, genre, author, pageCount){
        super(title, year, genre)
        this.author = author
        this.pageCount = pageCount
    }
    getSummary(){
        return `${this.title}: 'Dune' by ${this.author} pages: ${this.pageCount}`
    }
}

// let book  = new Book("Book", 2002, "Drama", "Frank Herbert", 412)
// console.log(book.getSummary());
