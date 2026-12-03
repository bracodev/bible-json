export interface Verse {
    book: number;
    chapter: number;
    verse: number;
    text: string;
}

export interface BookData {
    name: string;
    chapters: string[][];
}

export interface BibleJson {
    [bookName: string]: string[][];
}