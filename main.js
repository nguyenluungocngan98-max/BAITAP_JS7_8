/**
 * 
 */
// Khai báo mảng toàn cục
const listNumber = [];
let result = "";
// hàm lấy danh sách mảng số nguyên
function getArrNumber() {
    const input = document.getElementById("arrInt").value * 1;
    if (!isNaN(input)) {
        listNumber.push(input);
    }

    result = `Mảng : ${listNumber.join(", ")}`;
    const divShowArray = document.getElementById("showArr");
    divShowArray.innerHTML = result;
}

function sumPositive() {
    let sum = 0;
    for (let i = 0; i < listNumber.length; i++) {
        const number = listNumber[i];
        if (number > 0) {
            sum += number;
        }
    }
    result = `Tổng các số dương trong mảng là: ${sum}`;
    const divshowResult = document.getElementById("showResult");
    divshowResult.innerHTML = result;
}

function countPositive() {
    let count = 0;
    for (let i = 0; i < listNumber.length; i++) {
        const number = listNumber[i];
        if (number > 0) {
            count++;
        }

    }
    result = `Số lượng số dương: ${count}`;
    const divshowResult = document.getElementById("showResult");
    divshowResult.innerHTML = result;
}

function findMinValue() {
    let min = listNumber[0];
    for (let i = 1; i < listNumber.length; i++) {
        if (listNumber[i] < min) {
            min = listNumber[i];
        }
    }
    result = `Số nhỏ nhất: ${min}`;
    const divshowResult = document.getElementById("showResult");
    divshowResult.innerHTML = result;

}

function minPositive() {
    let minPos = -1;
    for (let i = 0; i < listNumber.length; i++) {
        const number = listNumber[i];
        if (number > 0) {
            if (minPos === -1 || number < minPos) {
                minPos = number;
            }
        }
    }
    result = `Số duơng nhỏ nhất: ${minPos}`;
    const divshowResult = document.getElementById("showResult");
    divshowResult.innerHTML = result;
}

function lastEven() {
    let evenNumber = -1;
    for (let i = 0; i < listNumber.length; i++) {
        const number = listNumber[i];
        if (number % 2 === 0) {
            evenNumber = number;
        }
    }
    result = `Số chẵn cuối cùng: ${evenNumber}`;
    const divshowResult = document.getElementById("showResult");
    divshowResult.innerHTML = result;
}

function swap(pos1, pos2) {
    const i = document.getElementById("pos1").value;
    const j = document.getElementById("pos2").value;

    if (i >= 0 && j >= 0 && i < listNumber.length && j < listNumber.length) {
        let temp = listNumber[i];
        listNumber[i] = listNumber[j];
        listNumber[j] = temp;

        result = `Mảng sau khi đổi chỗ:  ${listNumber}`;
    } else {
        result = ("Vị trí không hợp lệ!");
    }
    const divshowResult = document.getElementById("showResult");
    divshowResult.innerHTML = result;
}

function sortArray() {
    for (let i = 0; i < listNumber.length - 1; i++) {
        for (let j = i + 1; j < listNumber.length; j++) {
            if (listNumber[i] > listNumber[j]) {
                let temp = listNumber[i];
                listNumber[i] = listNumber[j];
                listNumber[j] = temp;
            }
        }
    }
    result = `Mảng sau khi sắp xếp:  ${listNumber}`;
    const divshowResult = document.getElementById("showResult");
    divshowResult.innerHTML = result;
}

function isPrime(n){
    if(n < 2) return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if( n % i === 0){
            return false;
        }
    }
    return true;
}

function fistPrime(){
    let prime = -1;

    for (let i = 0; i < listNumber.length; i++) {
        if(isPrime(listNumber[i])){
            prime = listNumber[i];
            break;
        }
    }
    result = `Số nguyên tố đầu tiên:  ${prime}`;
    const divshowResult = document.getElementById("showResult");
    divshowResult.innerHTML = result;
}

function countInteger(){
    const input = document.getElementById("arrFloat").value;

}

function comparePosNeg() {
    let pos = 0;
    let neg = 0;
    for (let i = 0; i < listNumber.length; i++) {
        if(listNumber[i] > 0){
            pos ++;
        } else {
            neg ++;
        }
    }
    if(pos > neg) result = "Mảng có số dương nhiều hơn số âm";
    else if(pos < neg) result = "Mảng có số dương ít hơn số âm";
    else result = "Mảng có số dương bằng với số âm";
    const divshowResult = document.getElementById("showResult");
    divshowResult.innerHTML = result;
}