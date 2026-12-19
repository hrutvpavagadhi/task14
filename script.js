let a = 26
let i = 0
let sum = 0
for(i;i <= a;i++){
    sum = sum + i
}
console.log("sum of first " +a+ " numbers is: " +sum);
for(i = 1;i <= 10;i++){
    console.log(a+ " * " +i+ " = " +(a*i));    
}
for (i = 2; i < a; i++) {
    if (a % i == 0) {
        break;
    }
}
if (i == a && a > 1) {
    console.log(a+ " is prime number");
}
else {
    console.log(a+ " is not a prime number");
}
for(i = 1;i <= a; i++){
    if(a % i == 0){
        console.log("factors: "+i);
        
    }
}
let digSum = 0;

while (a > 0) {
    digSum = digSum + a % 10;
    a = (a - a % 10) / 10;
}

console.log("sum of digits: "+digSum);

a = 153;
let temp = a;

while (temp > 0) {
    let digit = temp % 10;
    a = a - digit * digit * digit;
    temp = (temp - digit) / 10;
}

if (a == 0) {
    console.log("Armstrong number");
}
else {
    console.log("Not an Armstrong number");
}