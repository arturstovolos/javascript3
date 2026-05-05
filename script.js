function random(min, max) {
    return Math.random() * (max - min) + min;
}
console.log("Задание 1:");
console.log(random(1, 5));
console.log(random(10, 20));

function isPrime(n) {
    if (n <= 1) return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }

    return true;
}
console.log("Задание 2:");
console.log(isPrime(2));  
console.log(isPrime(10));
console.log(isPrime(17));  
function sumTo(n) {
    let sum = 0;

    if (n > 0) {
        for (let i = 1; i <= n; i++) {
            sum += i;
        }
    } else {
        for (let i = 1; i >= n; i--) {
            sum += i;
        }
    }

    return sum;
}
console.log("Задание 3:");
console.log(sumTo(5));  
console.log(sumTo(-3));