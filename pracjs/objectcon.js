function user (name,age,city) {
    this.name = name;
    this.age = age;
    this.city = city;
    this.greet = function () {
        console.log("Hello, my name is " + this.name);
    };
    this.sayage = function() {
        console.log("I am " + this.age + " years old");
    }

}