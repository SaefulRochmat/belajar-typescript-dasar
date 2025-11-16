import { sayHello } from "../src/say-hello";

describe ("sayHello", function() {
    it ("should say Hello Saeful", function() {
        expect(sayHello("Saeful")).toBe("Hello Saeful");
    })
})