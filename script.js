class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    getData() {
        return `${this.name} is ${this.age} y.o`;
    }
}

class Employee extends Person {
    constructor(name, age, position) {
        super(name, age);
        this.position = position;
    }

    getData() {
        return `${this.name} is ${this.age} years old and works as ${this.position}`;
    }
}

class Department {
    constructor(name) {
        this.name = name;
        this.employees = [];
    }

    addEmployee(employee) {
        this.employees.push(employee);
    }

    listEmployees() {
        return this.employees.map(i => i.getData()).join("\n");
    }
}

const emp1 = new Employee("Gigi", 18, "Frontend Developer");
const emp2 = new Employee("Sulxani", 25, "Backend Developer");

const developerStatus = new Department("Development");

developerStatus.addEmployee(emp1);
developerStatus.addEmployee(emp2);

console.log(`Employees in the ${developerStatus.name} department:`);
console.log(developerStatus.listEmployees());
