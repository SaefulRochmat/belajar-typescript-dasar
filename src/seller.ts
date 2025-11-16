// Interface merupakan sebuah tipe data bawaan dari Typescript yang digunakan untuk mendefinisikan struktur sebuah objek.
// Intergace hampir sama dengan type alias, namun interface lebih fleksibel karena bisa di extend atau di implement oleh class.

export interface Seller {
    id: number,
    name: string,
    address? : string,
    readonly nib: string,
    readonly npwp: string,
}