describe('Array', function () {
    it('Should be Array', function () {
        // Array generic
        const names = ['Saeful', 'Rochmat', 'Asep'];
        const umur = [23, 20, 19];
        const isMaried = [false, true, false];
    });
    it('Should be support ReadonlyArray', function () {
        // ReadonlyArray tidak bisa diubah
        const Hobbies = ['Coding', 'Gaming', 'Traveling'];
        console.info(Hobbies);
    });
    it('Should Support Tuple', function () {
        // Array Tuple
        const person = ['Saeful', 23];
        console.info(person);
    });
});
export {};
//# sourceMappingURL=array.test.js.map