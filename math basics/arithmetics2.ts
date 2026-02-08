function mod(n: number, p: number): number {
  return ((n % p) + p) % p;
}
export class FieldElement {
  readonly value: number;
  readonly prime: number;

  constructor(value: number, prime: number) {
    if (prime <= 1) {
      throw new Error("Prime must be > 1");
    }
    this.prime = prime;
    this.value = mod(value, prime);
  }
}
equals(other: FieldElement): boolean {
  return (
    this.value === other.value &&
    this.prime === other.prime
  );
}
add(other: FieldElement): FieldElement {
  this.assertSameField(other);
  return new FieldElement(
    this.value + other.value,
    this.prime
  );
}

sub(other: FieldElement): FieldElement {
  this.assertSameField(other);
  return new FieldElement(
    this.value - other.value,
    this.prime
  );
}
mul(other: FieldElement): FieldElement {
  this.assertSameField(other);
  return new FieldElement(
    this.value * other.value,
    this.prime
  );
}
inv(): FieldElement {
  if (this.value === 0) {
    throw new Error("0 has no inverse");
  }

  let t = 0, newT = 1;
  let r = this.prime, newR = this.value;

  while (newR !== 0) {
    const q = Math.floor(r / newR);
    [t, newT] = [newT, t - q * newT];
    [r, newR] = [newR, r - q * newR];
  }

  if (r > 1) {
    throw new Error("Element not invertible");
  }

  return new FieldElement(t, this.prime);
}
div(other: FieldElement): FieldElement {
  return this.mul(other.inv());
}
private assertSameField(other: FieldElement) {
  if (this.prime !== other.prime) {
    throw new Error("Cannot operate on different fields");
  }
}
