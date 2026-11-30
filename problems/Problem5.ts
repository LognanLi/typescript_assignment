// Problem 5

// Function that counts occurrences of a specific item in an array using generics

export function countOccurrences<T>(arr: T[], item: T): number {
    return arr.filter((element) => element === item).length;
}

export default countOccurrences;
