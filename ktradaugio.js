let n = 20;

if (n % 2 === 0) {
    console.log(`Số ${n} là số chẵn`);
} else {
    console.log(`Số ${n} là số lẻ`);
}

if (n > 0) {
    console.log(`${n} là số dương`);
} else if (n < 0) {
    console.log(`${n} là số âm`);
} else {
    console.log(`${n} bằng 0`);
}

if (n > 0) {
    console.log("Các số từ 1 đến n:");

    for (let i = 1; i <= n; i++) {
        console.log(i);
    }
} else {
    console.log("Giá trị n không hợp lệ để tạo dãy số");
}

let sumFizz = 0;

console.log("FizzBuzz từ 1 đến 50:");

for (let i = 1; i <= 50; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } 
    else if (i % 3 === 0) {
        console.log("Fizz");
        sumFizz += i;
    } 
    else if (i % 5 === 0) {
        console.log("Buzz");
    } 
    else {
        console.log(i);
    }
}

console.log("Tổng các số Fizz (chia hết cho 3 nhưng không chia hết cho 5):", sumFizz);
