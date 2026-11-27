function pairSumUnsortedTwoPass(arr: number[], target: number): [number, number] | null {
    const numMap: Map<number, number> = new Map();

    // First pass: Store each number and its index in the map
    for (let i = 0; i < arr.length; i++) {
        numMap.set(arr[i], i);
    }

    // Second pass: Check if the complement exists in the map
    for (let i = 0; i < arr.length; i++) {
        const complement = target - arr[i];
        const index = numMap.get(complement);
        if (index !== undefined && index !== i) {
            return [i, index];
        }
    }

    return null;
}

// Example usage:
const arr = [3, 5, 2, -4, 8, 11];
const target = 7;
const result = pairSumUnsortedTwoPass(arr, target);

function pairSumUnsorted(arr: number[], target: number): [number, number] | null {
    const numMap: Map<number, number> = new Map();

    for (let i = 0; i < arr.length; i++) {
        const complement = target - arr[i];
        if (numMap.has(complement)) {
            return [numMap.get(complement)!, i];
        }
        numMap.set(arr[i], i);
    }

    return null;
}

// Example usage:
const arr2 = [-1, 3, 4, 2];
const target2 = 3;
const result2 = pairSumUnsorted(arr2, target2);

console.log(result2);
