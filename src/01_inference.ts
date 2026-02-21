export function add(a: number, b: number): number {
    return a + b;
}

console.log(add(2, 3));

let maybe : string | number;
maybe = (Math.random() > 0.5) ? "string" : 3;
console.log(maybe);
