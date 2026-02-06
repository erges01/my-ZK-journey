// 01_modular_arithmetic.ts

// In ZK, we don't use normal numbers (1, 2, 3...).
// We use "Finite Fields". Think of it like a clock.
// If the clock has size 12, then 10 + 4 = 2 (not 14).

// A small prime number to act as our "Field Size" (p)
// In real ZK (Circom), this number is huge: 21888242871839275222246405745257275088548364400416034343698204186575808495617
const P = 13n; // Using a small prime (13) for learning. 'n' means BigInt in JS.

// 1. Modular Addition
// Formula: (a + b) % p
function add(a: bigint, b: bigint): bigint {
    const sum = a + b;
    return sum % P;
}

// 2. Modular Subtraction (Tricky!)
// If we do (2 - 5) % 13, normally that's -3.
// But finite fields have NO negative numbers.
// We must "loop around" the clock.
function sub(a: bigint, b: bigint): bigint {
    const diff = a - b;
    // If negative, add P until positive (or just add P once if inputs are < P)
    if (diff < 0n) {
        return diff + P;
    }
    return diff % P;
}

// Testing our ZK Math
console.log("Field Size (P):", P);
console.log("-------------------");

const x = 10n;
const y = 4n;

console.log(`Normal: ${x} + ${y} = ${x + y}`);
console.log(`ZK Add: ${x} + ${y} = ${add(x, y)}  (Because 14 % 13 = 1)`);

const a = 2n;
const b = 5n;

console.log(`\nNormal: ${a} - ${b} = ${a - b}`);
console.log(`ZK Sub: ${a} - ${b} = ${sub(a, b)} (Because -3 wraps around to 10)`);