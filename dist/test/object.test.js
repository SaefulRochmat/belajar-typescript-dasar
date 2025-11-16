// object type adalah tipe data yang berisi kumpulan properti, biasanya object type digunakan untuk contoh sederhana dan tidak kompleks
// jika object type sudah kompleks, biasanya kita menggunakan type alias atau interface
describe('Object', function () {
    it('Should support object types', function () {
        const orang = {
            nama: 'Saeful',
            umur: 23
        };
        console.info(orang);
        orang.nama = 'Saeful Rochmat';
        orang.umur = 233;
        console.info(orang);
    });
});
export {};
//# sourceMappingURL=object.test.js.map