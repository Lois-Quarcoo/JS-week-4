class People {
    constructor(height, age) {
        this.height = height;
        this.age = age;
    }

    describe() {
        console.log(`Lois is ${this.age} years old and ${this.height} ft tall`);
    }
}

class Woman extends People {}

const womanInstance = new Woman(5.6, 20);
womanInstance.describe();



