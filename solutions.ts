function filterEvenNumbers(numbers: number[]): number[] {
    return numbers.filter(num => num % 2 === 0);
}


function reverseString(str: string): string {
    return str.split('').reverse().join('');
}


type StringOrNumber = string | number;
function checkType(value: StringOrNumber): string {
    if (typeof value === 'string') {
        return `The value is a string: ${value}`;
    } else {
        return `The value is a number: ${value}`;
    }
}


function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] { 
    return obj[key];
}

const user = {
    name: "Alice",
    age: 30,
    isStudent: true
}
getProperty(user, "name");



interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

function toggleReadStatus(book: Book): Book & { isRead: boolean } {
    return {
        ...book,
        isRead : true
    };
}



class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: number;

    constructor(name: string, age: number, grade: number) {
        super(name, age);
        this.grade = grade;
    }
}
const student = new Student("Bob", 20, 90);



const getIntersection = <T, U>(setA: Set<T>, setB: Set<U>): Set<T & U> => {
    const intersection = new Set<T & U>();
    setA.forEach(itemA => {
        if (setB.has(itemA as unknown as U)) {
            intersection.add(itemA as unknown as T & U);
        }
    });
    return intersection;
}
