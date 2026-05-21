How Generics Help Build Reusable and Strictly Typed Code in TypeScript

Introduction =>

When developing applications, we often write functions or components that perform similar tasks for different types of data. Writing separate code for strings, numbers, objects, or arrays which can easlily create duplication and sometimes confusion. TypeScript Generics solve this problem by allowing us to write reusable code while maintaining strict type safety.

Body =>

Generics make functions, classes, and components flexible enough to work with different data types without losing the benefits of TypeScript's type checking.

I will demonstrate two example to show the difference which will help understand the use of generics in typescript.

without generices..
function getValue(value: string): string {
    return value;
}

function getNumber(value: number): number {
    return value;
}

The problem here is that we need separate functions for different data types.


with generics..
function getValue<T>(value: T): T {
    return value;
}

console.log(getValue<string>("Hello"));
console.log(getValue<number>(100));

Here, T acts as a placeholder type. TypeScript automatically replaces T with the actual type when the function is called.


Conclusion

Generics allow developers to create reusable and flexible code without sacrificing strict typing. 