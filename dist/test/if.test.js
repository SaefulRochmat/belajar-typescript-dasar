describe('If Sstatement', function () {
    it('Should support in typescript', function () {
        const examValue = 90;
        if (examValue > 80) {
            console.info('Good');
        }
        else if (examValue > 60) {
            console.info('Not Bad');
        }
        else {
            console.info("Try Again");
        }
    });
    it('Should support tenary operator', function () {
        const value = 80;
        const say = value >= 90 ? "Congrats" : "Try Again";
        console.info(say);
    });
    it('Should support switch statement', function () {
        function sayHello(name) {
            switch (name) {
                case "Saeful":
                    return "Hello Saeful";
                case "Budi":
                    return "Hello Bud";
                case "Rohmat":
                    return "Hello Ganteng";
                default:
                    return "Hello";
            }
        }
        console.info(sayHello("Saeful"));
        console.info(sayHello("Budi"));
        console.info(sayHello("Rohmat"));
    });
});
export {};
//# sourceMappingURL=if.test.js.map