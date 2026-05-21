# Assignment 1

## Overview
This repository contains a small TypeScript assignment with utility functions demonstrating basic type-safe programming concepts.

The project includes implementations for:
- filtering even numbers from arrays
- reversing strings
- type narrowing with union types
- generic property access
- interfaces and object transformations
- classes and inheritance
- generic set intersection

## Files
- `solutions.ts` — TypeScript source file with all implemented functions and examples.
- `README.md` — this file.
- `blog-1.md`, `blog-2.md` — additional markdown files present in the workspace.

## Features
- `filterEvenNumbers(numbers: number[]): number[]`
  - returns only the even numbers from an array.
- `reverseString(str: string): string`
  - returns the reversed version of the input string.
- `checkType(value: string | number): string`
  - detects whether the input is a string or number and returns a formatted message.
- `getProperty<T, K extends keyof T>(obj: T, key: K): T[K]`
  - generic getter for object properties, preserving type safety.
- `toggleReadStatus(book: Book): Book & { isRead: boolean }`
  - returns a new object with an added `isRead` flag.
- `Person` and `Student` classes
  - demonstrates class construction and inheritance.
- `getIntersection<T, U>(setA: Set<T>, setB: Set<U>): Set<T & U>`
  - computes the intersection of two sets while preserving generic typing.

## Usage
1. Install TypeScript if not already installed:
   ```bash
   npm install -g typescript
   ```
2. Compile the TypeScript file:
   ```bash
   tsc solutions.ts
   ```
3. Run the generated JavaScript file with Node.js:
   ```bash
   node solutions.js
   ```

## Notes
- The code is written in TypeScript and uses generics and interfaces to illustrate type-safe patterns.
- This repository is structured for learning and review of TypeScript fundamentals.
