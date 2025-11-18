# TypeScript ব্লগ পোস্ট

এই ব্লগে আমরা TypeScript-এর দুটি গুরুত্বপূর্ণ বিষয় নিয়ে আলোচনা করব:

1. Interfaces বনাম Types
2. keyof Keyword

---

## ১. TypeScript-এ Interfaces এবং Types এর পার্থক্য

TypeScript-এ `interface` এবং `type` দুটি ভিন্নভাবে ডেটা টাইপ ডিফাইন করতে ব্যবহৃত হয়। তবে এদের মধ্যে কিছু গুরুত্বপূর্ণ পার্থক্য রয়েছে:

### Interfaces
- কেবল অবজেক্টের কাঠামো (structure) নির্ধারণ করতে ব্যবহৃত হয়।
- একাধিক `interface` একত্রিত (extend) করা যায়।
- runtime-এ কোনও প্রভাব নেই, শুধুমাত্র compile-time type checking-এর জন্য।

```ts
interface User {
    name: string;
    age: number;
}

interface Employee extends User {
    salary: number;
}

const emp: Employee = { name: "Lukman", age: 25, salary: 50000 };
```

### Types
- Primitive, union, tuple, function, বা object সবকিছুর জন্য ব্যবহার করা যায়।
- `type` কে extend বা merge করা যায় না, তবে intersection type ব্যবহার করা যায়।

```ts
type User = {
    name: string;
    age: number;
};

type Employee = User & {
    salary: number;
};

const emp: Employee = { name: "Lukman", age: 25, salary: 50000 };
```

**মূল পার্থক্য:**
- `interface` মূলত অবজেক্টের জন্য, আর `type` আরও versatile।
- একাধিক `interface` merge করা যায়, কিন্তু `type` merge করা যায় না।

---

## ২. TypeScript-এ `keyof` কীওয়ার্ড

`keyof` হলো TypeScript-এর একটি keyword, যা কোন object type-এর **সকল key-এর union type** প্রদান করে।

```ts
type User = {
    name: string;
    age: number;
};

type UserKeys = keyof User; 
// UserKeys এর মান হবে "name" | "age"

const key1: UserKeys = "name"; // ঠিক
const key2: UserKeys = "age";  // ঠিক
// const key3: UserKeys = "salary"; // ❌ Error: 'salary' নেই User type-এ
```

### ব্যবহারিক উদাহরণ

```ts
function getProperty(obj: User, key: keyof User) {
    return obj[key];
}

const user: User = { name: "Lukman", age: 25 };
console.log(getProperty(user, "name")); // Lukman
```

**উপসংহার:**
`keyof` ব্যবহার করে আমরা type-safe ভাবে object-এর key access করতে পারি।