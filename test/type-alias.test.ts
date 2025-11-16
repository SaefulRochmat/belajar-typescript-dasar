import type { Product, Category } from "../src/type-alias"

describe ('Type Alias', function() {
    it('Should support type aliases', function() {
        const category: Category = {
            id: '1',
            name: 'Mobil',
        }

        const product: Product = {
            id: '1',
            name: 'Ferari',
            price: 1000000000000,
            category: category,
        }

        console.table(category)
        console.table(product)
    })
})