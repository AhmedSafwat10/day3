function calckNum(getNum){
    var sum = 0, even = 0, odd = 0;
    var getNum = Number(prompt("enter a number"))
    for (let i = 1; i <= getNum; i++) {
        sum +=i ; 
        if ( i % 2 === 0 ){
            even++;
        }
        else {
            odd++;
        }
    }
console.log(sum);
console.log(even);
console.log(odd);
}
calckNum();