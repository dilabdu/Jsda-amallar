// TODO Boolean1. A butun soni berilgan. Jumlani rostlikka tekshiring: "A soni musbat".

// let A = Number(prompt("musbat son kiriting:"));
// let natija = (A > 0);
// console.log(natija); // true chiqadi

// TODO Boolean2. A butun soni berilgan. Jumlani rostlikka tekshiring: "A soni toq son".

// let A = Number(prompt("Juft sonni kiriting:"));
// let natija = (A%2===1);
// console.log(natija);

// TODO Boolean3. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A>2 va B <=3".

// let input = prompt("A va B sonlarni kiriting:");
// let sides = input.split(" ").map(Number);
// let A = sides[0];
// let B = sides[1];
// let result=(A>2 && B<=3);
// console.log(result);

// TODO Boolean4. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A <= B <= C"

// let numbers=prompt("A,B,C sonlarni kiriting:");
// let number=numbers.split(" ").map(Number);
// let A=number[0];
// let B=number[1];
// let C=number[2];
// let result = A<=B && B<=C;
// console.log(result);

// TODO Boolean5. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlarining har ikkalasi ham yoki toq son yoki juft son".

// let numbers = prompt("A,B sonlarni kiriting:");
// let number = numbers.split(" ").map(Number);
// let A = number[0];
// let B = number[1];
// let result=(A%2===1 && B%2===1 )||( A%2===0 && B%2===0);
// console.log(result);

// TODO Boolean6.  Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlarning hech bo'lmaganda bittasi musbat".

// let numbers = prompt("A,B,C sonlarni kiriting:");
// let number = numbers.split(" ").map(Number);
// let A = number[0];
// let B = number[1];
// let C = number[2];
// let result =A>0 || B>0 || C>0;
// console.log(result);

// TODO Boolean7. Uch xonali son berilgan. Jumlani rostlikka tekshiring: “Ushbu sonning barcha raqamlari har xil".

// let a = 762;
// let b = a % 10;
// let c = a % 100;
// let d = (c - b) / 10;
// let k = (a - c) / 100;
// let result = b !== d && d !== k && b !== k;
// console.log(result);

// TODO Boolean8. Jumlani rostlikka tekshiring: "Berilgan uchta butun sonlarning hech bo'lmaganda 2 tasi bir biriga teng".

// let a = 855;
// let b = a % 10;
// let c = a % 100;
// let d = (c - b) / 10;
// let k = (a - c) / 100;
// let result = b === d || d === k || b === k;
// console.log(result);

// ? UYGA VAZIFA
// TODO Boolean1. A butun soni berilgan. Jumlani rostlikka tekshiring: "A soni juft son”.

// let A=8765334;
// let result=A%2===0;
// console.log(result);

// TODO Boolean2. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A >= 0 yoki B <-2"

// let A= 30;
// let B=50;
// let result= A>=0 || B<-2;
// console.log(result);

// TODO Boolean3. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "B soni A va C sonlari orasida yotadi".
// let A = 100;
// let B = 248;
// let C = 543;

// let result=A<B && B<C;
// console.log(result);

//TODO Boolean4. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlari toq sonlar".

// let A = 29;
// let B = 43;
// let result = A % 2 === 1 && B % 2 === 1;
// console.log(result);

// TODO Boolean5. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlarning hech bo'lmaganda bittasi toq son".

// let A = 2;
// let B = 57;
// let result = A % 2 === 1 || B % 2 === 1;
// console.log(result);

// TODO Boolean6. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlarning faqat bittasi toq son".

// let A = 27;
// let B = 50;
// let result = (A % 2 === 1 && B % 2 === 0) || (B % 2 === 1 && A % 2 === 0);
// console.log(result);

// TODO Boolean7. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlarning har biri musbat".

// let A = 2;
// let B = 7;
// let C = 4;

// let result = A > 0 && B > 0 && C > 0;
// console.log(result);

// TODO Boolean8. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlaridan faqat bittasi musbat son".

// let A = -6;
// let B = -84;
// let C = 64;

// let result = (A > 0 && B < 0 && C < 0)||(A < 0 && B > 0 && C < 0)||(A < 0 && B < 0 && C > 0);
// console.log(result);

// TODO Boolean9. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlardan faqat ikkitasi musbat son".

// let A = 595;
// let B = 4;
// let C = -289;

// let result = (A > 0 && B > 0 && C < 0)||(A > 0 && B < 0 && C > 0)||(A < 0 && B > 0 && C > 0);
// console.log(result);

// TODO Boolean10. Musbat butun son berilgan. Jumlani rostlikka tekshiring: "Berilgan son ikki xonali juft son".

// let A = 98;
// let result = (A % 2 == 0) && (10 <= A && A <= 99);
// console.log(result);

// TODO Boolean11. Musbat butun son berilgan. Jumlani rostlikka tekshiring: "Berilgan son uch xonali toq".

// let  A=357
// let result=(A>=100&&A<=999);
// console.log(result);

// TODO Boolean12. Jumlani rostlikka tekshiring: "Berilgan uchta butun sonlarning hech bo'lmaganda bir jufti o'zaro qarama-qarshi".

// let A = -598;
// let B = -405;
// let C = 405;

// let result = A / B === -1 || A / C === -1 || B / C === -1;
// console.log(result);

// TODO Boolean13. Uch xonali son berilgan. Jumlani rostlikka tekshiring: “Ushbu sonning raqamlari ketama- ket o'suvchi bo'lib joylashgan".

// let A=589;
// let B=A%10;
// let C=A%100;
// let D=(C-B)/10;
// let K=(A-C)/100;
// let result=K<D&&D<B;
// console.log(result);

// TODO Boolean14. Uch xonali son berilgan. Jumlani rostlikka tekshiring: "Ushbu sonning raqamlari ketama- ket o'suvchi bo'lib joylashgan yoki kamayuvchi ketma-ketlikka ega".

// let A = 987;
// let B = A % 10;
// let C = A % 100;
// let D = (C - B) / 10;
// let K = (A - C) / 100;
// let result = (K < D && D < B) || (K > D && D > B);
// console.log(result);

// TODO Boolean15. Uch xonali son berilgan. Jumlani rostlikka tekshiring: "Ushbu sonni chapdan o'qiganda ham, o'ngdan o'qiganda ham bir xil".

let A = 545;
let B = A % 10;
let C = A % 100;
let D = (C - B) / 10;
let K = (A - C) / 100;
let result = K===B;
console.log(result);
