"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// simple version
console.log("Hello, World!");
// complex version with class
class HelloWorld {
    message;
    constructor(message = "Hello, World!") {
        this.message = message;
    }
    greet() {
        console.log(this.message);
    }
    setMessage(newMessage) {
        this.message = newMessage;
    }
    getMessage() {
        return this.message;
    }
}
// create an instance and use it
const hello = new HelloWorld();
hello.greet(); // Output: Hello, World!
// change the message and greet again
hello.setMessage("Hello, TypeScript!");
hello.greet(); // Output: Hello, TypeScript!
console.log(`Final message is: ${hello.getMessage()}`);
//# sourceMappingURL=index.js.map