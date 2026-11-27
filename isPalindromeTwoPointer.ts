// palindrome
const s1="racecar";
const s2="hello";
const s3="a dog! a panic in a pagoda";

function isPalindrome(s: string): boolean {
    const cleaned = s.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
    const reversed = cleaned.split('').reverse().join('');
    return cleaned === reversed;
}

isPalindrome(s1); // true
isPalindrome(s2); // false
isPalindrome(s3); // true

function isPalindromeTwoPointer(s: string): boolean {
    let left = 0;
    let right = s.length - 1;
    while (left < right) {
        while (left < right && !isAlphaNumeric(s[left])) {
            left++;
        }
        while (left < right && !isAlphaNumeric(s[right])) {
            right--;
        }
        if (s[left].toLowerCase() !== s[right].toLowerCase()) {
            return false;
        }
        left++;
        right--;
    }   

    return true;
}

function isAlphaNumeric(value: string): boolean {
  return /^[\p{L}\p{N}]+$/u.test(value);
}

isPalindromeTwoPointer(s1); // true
// isPalindromeTwoPointer(s2); // false
isPalindromeTwoPointer(s3); // true

const mandrin1 = "我爱你";
const mandrin2 = "你好";
const mandrin3 = "上海自来水来自海上";
isPalindromeTwoPointer(mandrin1); // false
isPalindromeTwoPointer(mandrin2); // false
isPalindromeTwoPointer(mandrin3); // true


// let x = 5;
// let y = ++x;
