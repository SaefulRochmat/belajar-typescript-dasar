// Type Alias biasanya digunakan untuk mendefinisikan tipe data yang kompleks
export type ID = string | number;

export type Category = {
    id: ID;
    name: string;
}

export type Product = {
    id: ID;
    name: string;
    price: number;
    category: Category;
}