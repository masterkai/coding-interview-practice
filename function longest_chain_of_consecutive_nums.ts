function longest_chain_of_consecutive_numbers(nums: number[]): number {
    if (nums.length === 0) return 0;
    const numSet = new Set(nums);
    let longest = 0;

    for (const num of numSet) {
        if (!numSet.has(num - 1)) {
            let current = num;
            let currentLength = 1;

            while (numSet.has(current + 1)) {
                current++;
                currentLength++;
            }

            longest = Math.max(longest, currentLength);
        }
    }

    return longest;
}

const testCases: { input: number[]; expected: number }[] = [
    { input: [100, 4, 200, 1, 3, 2], expected: 4 },
    { input: [0, -1], expected: 2 },
    { input: [1, 2, 0, 1], expected: 3 },
    { input: [], expected: 0 },
    { input: [10], expected: 1 },
    { input: [1, 2, 3, 4, 5], expected: 5 },
    { input: [5, 4, 3, 2, 1], expected: 5 },
    { input: [1, 3, 5, 7], expected: 1 },
    { input: [1, 2, 3, 10, 11, 12], expected: 3 },
    { input: [1, 2, 3, 4, 5, 6, 7, 8, 9], expected: 9 },
];

for (const { input, expected } of testCases) {
    const result = longest_chain_of_consecutive_numbers(input);
    console.log(`Input: ${input}, Expected: ${expected}, Got: ${result}`);
}

const arr = [100, 4, 200, 1, 3, 2];
const set = new Set(arr);
console.log(set.has(100)); // true

// get the first element of the set
const firstElement = set.values().next().value;
console.log(firstElement); // 100
// get the last element of the set
const lastElement = Array.from(set).pop();
console.log(lastElement); // 2
// so set is iterable, but it does not have a length property. You can use the size property to get the number of elements in the set.