describe('Type Alias', function () {
    it('Should support type aliases', function () {
        const category = {
            id: '1',
            name: 'Mobil',
        };
        const product = {
            id: '1',
            name: 'Ferari',
            price: 1000000000000,
            category: category,
        };
        console.table(category);
        console.table(product);
    });
});
export {};
//# sourceMappingURL=type-alias.test.js.map