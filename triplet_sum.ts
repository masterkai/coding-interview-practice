function triplet_sum(nums: number[]): number[][]  {
    const triplets = [];
    const sortedNums = nums.sort((a, b) => a - b);
   
    const n = sortedNums.length;

    for (let i = 0; i < n - 2; i++) {
        if (sortedNums[i] > 0) break; // Since the array is sorted, no need to continue if the current number is greater than 0
        if (i > 0 && sortedNums[i] === sortedNums[i - 1]) continue; // Skip duplicates

        const target = -sortedNums[i];
        const pairs = pair_sum_sorted_all_pairs(sortedNums, i + 1, target);
        for (const pair of pairs) {
            triplets.push([sortedNums[i], ...pair]);
        }
    }

    return triplets;
}   


function pair_sum_sorted_all_pairs(nums: number[], start: number, target: number): number[][] {
    const pairs = [];
    let left = start;
    let right = nums.length - 1;
    while (left < right) {
        const sum = nums[left] + nums[right];
        if (sum === target) {
            pairs.push([nums[left], nums[right]]);
            left++;
            right--;
            // Skip duplicate values
            while (left < right && nums[left] === nums[left - 1]) {
                left++;
            }

            while (left < right && nums[right] === nums[right + 1]) {
                right--;
            }
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }
    return pairs;
}

const nums = [-1, 0, 1, 2, -1, -4];
const result = triplet_sum(nums);
console.log(result); // Output: [[-1, -1, 2], [-1, 0, 1]]
