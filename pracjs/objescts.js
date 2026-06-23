let person = {
    name: "John",
    age: 30,
    city: "New York",
    ismarried: false,
    hobbies: ["reading", "traveling", "cooking"],
    greet: function () {
        console.log("Hello, mynameis " + this.name);

    },
    sayage() {
        console.log("I am " + this.age + " years old");
    }
}
person.greet()



