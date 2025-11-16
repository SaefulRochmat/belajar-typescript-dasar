describe ('Function', function () {
    it('Should support in typescript', function() {
        
        function sayHello (name: string): string {
            return `Hello ${name}`;
        }

        expect(sayHello("Saeful")).toBe("Hello Saeful")

        function printHello(name: string): void {
            console.info(`Hello ${name}`)
        }

        printHello("Saeful");
    })

    it('Should support default value', function () {
        function sayHello(name: string = "Tamu"): string {
            return `Hello ${name}`
        }

        expect(sayHello("Kiki")).toBe("Hello Kiki");
        expect(sayHello()).toBe("Hello Tamu");
    })

    it('Should support rest parameter', function() {
        function sum(...values: number[]): number {
            let total = 0;
            for (const value of values) {
                total += value;
            }
            return total;
        }

        expect(sum(1,2,3,4,5,6)).toBe(21)
    })

    it('should support optionals parameter', function() {
        function sayHello(firstName: string, lastName?: string): string {
            if(lastName) {
                return `Hello ${firstName} ${lastName}`
            }else {
                return `Hello ${firstName}`
            }
        }

        expect(sayHello("Saeful")).toBe("Hello Saeful")
        expect(sayHello("Saeful", "Rochmat")).toBe("Hello Saeful Rochmat")
    })

    it('Should support overload function', function() {
        function callMe(value: string): string;
        function callMe(value: number): number;
        function callMe(value: any): any {
            if (typeof value === "string") {
                return value.toUpperCase();
            } else if (typeof value === "number") {
                return value * 10;
            }
        }

        expect(callMe("saeful")).toBe("SAEFUL");
        expect(callMe(10)).toBe(100)
    })

    // function sebagai parameter
    it('should support function as parameter', function() {
        function sayHello(name: string, filter: (name: string) => string) {
            return `Hello ${filter(name)}`;
        }

        function toUpper(name: string): string {
            return name.toUpperCase();
        }

        expect(sayHello("Saeful", toUpper)).toBe("Hello SAEFUL");

        //anonymous function sebagai parameter
        expect(sayHello("rochmat", function (name: string): string {
            return name.toUpperCase();
        })).toBe("Hello ROCHMAT")

        //anonymous function sebagai parameter menggunakan arrow function
        expect(sayHello("ganteng", (name:string): string => name.toUpperCase())).toBe("Hello GANTENG")
    })
})