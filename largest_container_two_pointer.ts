function largest_container_brute_force(heights: number[]): number {
    let maxArea = 0;
    const n = heights.length;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const height = Math.min(heights[i], heights[j]);
            const width = j - i;
            const area = height * width;
            maxArea = Math.max(maxArea, area);
        }
    }
    return maxArea;
}

let heights = [1, 8, 6, 2, 5, 4, 8, 3, 7];
let height2 = [3,3,3,3]

function largest_container_two_pointer(heights: number[]): number {
    let maxArea = 0;
    let left = 0;
    let right = heights.length - 1;

    while (left < right) {
        const height = Math.min(heights[left], heights[right]);
        const width = right - left;
        const area = height * width;
        maxArea = Math.max(maxArea, area);

        if (heights[left] < heights[right]) {
            left++;
        } else if (heights[left] > heights[right]) {
            right--;
        } else {
            left++;
            right--;
        }
    }
    return maxArea;
}
console.log(largest_container_brute_force(heights)); // Output: 49
console.log(largest_container_two_pointer(heights)); // Output: 49
console.log(largest_container_two_pointer(height2)); // Output: 9