// undefined merupakan nilai default untuk parameter opsional, yang mana nilai optional nya adalah middleName dan lastName.
// undefined diberikan hanya kepada middleName, sedangkan lastName tetap diisi dengan nilai string 'Rochmat'.
describe('Optionals Parameter', function () {
    it('Should support null and undefined', function () {
        function getFullName(firstName, middleName, lastName) {
            if (middleName) {
                console.info(`Hello, ${firstName} ${middleName} ${lastName}`);
            }
            else {
                console.info(`Hello, ${firstName} ${lastName}`);
            }
        }
        getFullName('Saeful', 'Ganteng', 'Rochmat');
        const middleName = undefined;
        getFullName('Saeful', middleName, 'Rochmat');
        getFullName('Saeful', middleName, null);
    });
});
export {};
//# sourceMappingURL=optionals.test.js.map