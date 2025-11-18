type FormatValueType = string | number | boolean;
const formatValue = (value: FormatValueType): FormatValueType => {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    return !value;
  }
};

type GetLengthType = string | unknown[];
type LengthResult = number;
const getLength = (value: GetLengthType): LengthResult =>
  typeof value === "string"
    ? value.length
    : Array.isArray(value)
    ? value.length
    : 0;

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

interface FilterItem {
  title: string;
  rating: number;
}
const filterByRating = (items: FilterItem[]): FilterItem[] => {
  return items.filter((item) => item.rating >= 4);
};

interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}
const filterActiveUsers = (user: User[]): User[] => {
  return user.filter((user) => user.isActive);
};

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
const printBookDetails = (book: Book): void => {
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${
      book.publishedYear
    }, Available: ${book.isAvailable ? "Yes" : "No"}`
  );
};

type UniqueFunctionType = number | string;
const getUniqueValues = (
  arr1: UniqueFunctionType[],
  arr2: UniqueFunctionType[]
): UniqueFunctionType[] => {
  const result: UniqueFunctionType[] = [];
  let resultLength = 0;

  const addUnique = (value: UniqueFunctionType) => {
    let exists = false;
    for (let i = 0; i < resultLength; i++) {
      if (result[i] === value) {
        exists = true;
        break;
      }
    }
    if (!exists) {
      result[resultLength] = value;
      resultLength++;
    }
  };

  for (let i = 0; i < arr1.length; i++) addUnique(arr1[i]);
  for (let i = 0; i < arr2.length; i++) addUnique(arr2[i]);

  return result;
};

type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};
const calculateTotalPrice = (products: Product[]): number => {
  return products.reduce((total, product) => {
    const productTotal = product.price * product.quantity;
    const discountedTotal = product.discount
      ? productTotal * (1 - product.discount / 100)
      : productTotal;
    return total + discountedTotal;
  }, 0);
};
