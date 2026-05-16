// 1. დაწერეთ ფუნცქცია რომელიც მიიღებს მასივს არგუმენტად და 
// დააბრუნებს ამ მასივის საშუალო არითმეტიკულს.

function getAvg(arr) {
    let sum = 0
    for (let i = 0; i < arr.length; i ++) {
        sum += arr[i]
    }
    return sum / arr.length
}

//console.log(getAvg([1, 2, 3]))


// დაწერეთ ფუნცქია რომელიც პარამეტრად მიიღებს რიცხვს და დააბრუნებს 
// ამ რიცხვის შებრუნებულ მასივს თითოეული წევრით. მაგ: 35231 → [1,3,2,5,3]. 0 => [0]

function reverseIntoArr(num) {
    let strNum = String(num)
    let result = []
    for (let i = strNum.length - 1; i >= 0; i --) {
        result.push(parseInt(strNum[i]))
    }
    return result
}

//console.log(reverseIntoArr(35231))

// 3. დაწერეთ ფუნქცია რომელიც მიიღებს 2 მასივს არგუმენტად და 
// დააბრუნებს მასივის მხოლოდ იმ წევრებს რომელსაც 
// მეორე მასივი არ შეიცავს მაგ: a = [1, 2] და b = [1] 
// დააბრუნეთ [2]. a = [1, 2, 2, 2, 3] და b = [2] დააბრუნეთ [1, 3].
function extraction(arr1, arr2) {
    let result = []
    for (let i = 0; i < arr1.length; i++) {
        let found = false
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                found = true
            }
        }
        if (!found && result.indexOf(arr1[i]) === -1) {
            result.push(arr1[i])
        }
    }
    return result
}
//console.log(extraction([1, 2, 2, 2, 3], [2]))

// 4. დაწერეთ ფუნცქცია რომელსაც გადმოეცემა მასივი და 
// იპოვე მასივში მეორე ყველაზე დიდი რიცხვი. 
// მაგ: [10, 40, 20, 5, 30] => 30
function secondLargest(arr) {
    let first = arr[0]
    let second = arr[0]
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > first) {
            second = first
            first = arr[i]
        } else if (arr[i] > second && arr[i] !== first) {
            second = arr[i]
        }
    }
    return second
}
//console.log(secondLargest([10, 40, 20, 5, 30]))

// 5. დაწერეთ ფუნცქია რომელიც მიიღებს სტრინგების მასივს და 
// დააბრუნოს მხოლოდ იმ სიტყვების მასივი რომლებიც არის პალინდრომი.
// მაგ: ["mom", "car", "level", "dog"] => ["mom", "level"]
function getPalindromes(arr) {
    let result = []
    for (let i = 0; i < arr.length; i++) {
        let word = arr[i]
        let reversed = ""
        for (let j = word.length - 1; j >= 0; j--) {
            reversed += word[j]
        }
        if (word === reversed) {
            result.push(word)
        }
    }
    return result
}
//console.log(getPalindromes(["mom", "car", "level", "dog"]))

// 6. დაწერეთ ფუნცქია რომელიც მიიღებს რიცხვების მასივს და 
// დააბრუნებს რომელია ყველაზე ხშირად გამეორებადი რიცხვი. 
// მაგ: [4, 5, 6, 5, 4, 5] => 5
function mostFrequent(arr) {
    let maxCount = 0
    let mostFreq = arr[0]
    for (let i = 0; i < arr.length; i++) {
        let count = 0
        for (let j = 0; j < arr.length; j++) {
            if (arr[j] === arr[i]) {
                count++
            }
        }
        if (count > maxCount) {
            maxCount = count
            mostFreq = arr[i]
        }
    }
    return mostFreq
}
//console.log(mostFrequent([4, 5, 6, 5, 4, 5]))
