/// union type adalah tipe data yang dapat menampung lebih dari satu tipe data, tapi harus sesuai dari tipe data yang sudah ditentukan
describe('Union Type', function () {
    it('Should be Tipe Data Union', function () {
        let code = 'A001';
        code = 12344;
        code = true;
        code = 45.10000;
        console.info(code);
    });
    it('Should support typeof operator', function () {
        function process(value) {
            if (typeof value === 'string') {
                return value.toUpperCase();
            }
            else if (typeof value === 'number') {
                return value + 2;
            }
            else {
                return !value;
            }
        }
        expect(process('saeful')).toBe('SAEFUL');
        expect(process(1)).toBe(3);
        expect(process(true)).toBe(false);
    });
});
export {};
//# sourceMappingURL=tipeData-union.test.js.map