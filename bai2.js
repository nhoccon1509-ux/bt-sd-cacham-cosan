let numbers =  "025468";
let result = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i - 1] % 2 === 0 && numbers[i] % 2 === 0) {
        result += "-";
    }
    result += numbers[i];
}

console.log(result);