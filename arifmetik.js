// ARIFMETIK OPERATORLAR YORDAMIDA MASALALAR YECHISH

//TODO BEGIN 1 Doiraning radiusi R berilgan. Uning uzunligi L va yuzasi S aniqlansin.
// let r=prompt("doira Radiusini kiriting");
// let L= Math.PI*r**2;
// let S=2*Math.PI*r;

// console.log("Doiraning uzunlig: " + L.toFixed(2));
// console.log("Doiraning yuzasi: " + S.toFixed(2));

//TODO BEGIN 2 Ikkita manfiy bo`lmagan son a va b berilgan. Ularning o`rta geometrigi G aniqlansin.

// let a=prompt("a sonni kiriting");
// let b=prompt("b sonni kiriting");
// let G=(a*b)**0.5
// console.log("Ikkita sonni o'rta geometrigi "+ G);

//TODO BEGIN 3 x ning qiymati berilganda y funksiyaning qiymati aniqlansin.

// let x=prompt("x ni kiriting");
// let y=3*(x**6)-6*(x**2)-7;
// console.log("y funksiyaning qiymati"+y);

//TODO Begin4. X kg konfet A so`m turadi. 1 kg va Y kg konfet qancha turishini aniqlovchi programma tuzilsin.

// let X=prompt("X kg konfet massasini kiriting");
// let A=prompt("X kg konfet narxini kiriting");
// let K=A/X;
// console.log("1 kg konfet narxi " + K);
// let Y=prompt("Necha kg konfet kerakligini yozing" );
// let Z=A*Y/X;22
// console.log(`${Y} kg konfet narxi `+Z);

//TODO Begin5. Berilgan A va B sonlarining qiymatlarini almashtiring. A va B ning yangi qiymati ekranga chiqarilsin.

// var A=10;
// var B=20;
// var C=A;
// var A=B;
// var B=C;
// console.log(A);
// console.log(B);

// TODO Integer1. Ikki xonali son berilgan. Oldin uning o'nliklar xonasidagi raqamini, so`ng birlar xonasidagi raqamini hamda ularning yig’indisini chiqaruvchi programma tuzilsin.

// let a=48;
// let b=a%10;
// let c=(a-b)/10;
// console.log(`${c}`);
// console.log(`${b}`);
// console.log(b+c);

// TODO Integer2. Ikki xonali son berilgan. Uning raqamlari o'rnini almashtirishdan hosil bo`lgan sonni aniqlovchi programma tuzilsin.

// let x=67;
// let c=67%10;
// let k=(x-c)/10;
// let z=c*10+k;
// console.log(z);

// TODO Integer3 Uch xonali son berilgan. Uning yuzlar xonasidagi raqamini aniqlovchi programma tuzilsin.

// let n=568;
// let m=568%10;
// let y=(n-m)%100;
// let z=(n-y-m)/100;
// console.log(z);

// TODO 999 dan katta bo`lgan son berilgan. Bir marta bo`lib butunni va bo`lib qoldiqni olish operatsiyasidan foydalanib, berilgan sonni yuzliklar xonasidagi sonni aniqlovchi programma tuzilsin.

// let a=4583;
// let c=a%1000;
// let d=c%100;
// let k=(c-d)/100;
// console.log(k);

//TODO Integer5. Kun boshidan boshlab N sekund vaqt o`tti. Kun boshidan boshlab qancha soat, minut va sekund o'tganini aniqlovchi programma tuzilsin.

// function sekToHms(N) {
//   const hours = Math.floor(N / 3600);
//   const minutes = Math.floor((N % 3600) / 60);
//   const seconds = N % 60;

//   console.log(`${hours} soat ${minutes} minut ${seconds} sekund`);
// }

// const input = prompt("Sekund kiriting:");
// const s = parseInt(input, 10);
// alert(sekToHms(s));

//    UYGA VAZIFA

//TODO Begin1. To`g`ri to`rtburchakning tomonlari a va b berilgan. Uning yuzasi va perimetri aniqlansin.

// let a = prompt("a tomonni kiriting");
// let b = prompt("b tomonni kiriting");

// let S = a*b;
// let P =2*(a+b);

// console.log("To'g'ri to'rtburchakni yuzi " + S);
// console.log("To'g'ri to'rtburchakni Perimetri " + P);

//TODO Begin2. Aylananing diametri d berilgan. Uning uzunligi va yuzasi aniqlansin.
// let d =prompt("Aylana diametrini kiriting:");
// let l=Math.PI*d;
// let L=l.toFixed(2)
// let r=d/2;
// let s=Math.PI*r**2;
// let S=s.toFixed(2);
// console.log("Aylana uzunligi "+L);
// console.log("Doira yuzasi "+S);

//TODO Begin3. Kubning yon tomoni a berilgan. Uning hajmini V va to`la sirti S aniqlansin.

// let a=prompt("Kubning tomonini kiriting");
// let V=a**3;
// let S=6*(a**2);
// console.log(`Kubni hajmi ${V}`);
// console.log(`Kubni yuzasi ${S}`);

//TODO Begin4. Paralelepepidning tomonlari a, b, c berilgan. Uning hajmi Vni va to'la sirti Sni aniqlansin.

// let input = prompt("Parallelepiped tomonlarini kiriting:");
// let sides = input.split(" ").map(Number);

// let a = sides[0];
// let b = sides[1];
// let c = sides[2];

// let V = a * b * c;
// let S = 2 * (a*b + a*c + b*c);

// console.log("Hajmi:", V);
// console.log("Yuza:", S);

//TODO Begin5. Ikkita son a va b berilgan. Ularning o`rta arifmetigi M aniqlansin.

// let input = prompt(`to'rtburchak tomonlarini kiriting:`);
// let sides = input.split(" ").map(Number);
// let a = sides[0];
// let b = sides[1];
// let M = (a + b) / 2;
// console.log(M);

//TODO Begin6. To`gri uchburchakning katetlari a va b berilgan. Uning gipotenuzasi c va perimetri P aniqlansin.

// let input = prompt(`Uchburchak tomonlarini kiriting:`);
// let sides = input.split(" ").map(Number);
// let a = sides[0];
// let b = sides[1];

// let c = (a ** 2 + b ** 2) ** 0.5;
// let P = a + b + c;

// console.log("Uchburchak gipotenuzasi " + c);
// console.log("uchburchak Perimetri " + P);

//TODO Begin7. Umumiy markazga bo`lgan ikkita aylana radiusi berilgan. r1, r2. (r1 > r2). Ularning yuzalari S1 va S2, ularning ayirmasi S aniqlansin.

// let input=prompt("Doira radiuslarini kiriting");
// let sides=input.split(" ").map(Number);
// let r1=sides[0];
// let r2=sides[1];

// let pi=Math.PI;
// let p=pi.toFixed(2);
// let S1=p*r1**2;
// let S2=p*r2**2;
// let S=p*(r1**2-r2*2);
// console.log(S1);
// console.log(S2);
// console.log(S);

//TODO  Begin8. Aylananing uzunligi L berilgan. Uning radiusi R va yuzasi S aniqlansin.

// let L=28;
// let pi=3.14
// let r=L/(2*pi);
// let R=r.toFixed(2)
// let s=pi*R**2;
// let S=s.toFixed(2)
// console.log(R);
// console.log(S);

// TODO Begin9. Tekislikdagi berilgan ikki nuqta (x1, y1) va (x2, y2) orasidagi L masofa topilsin.

// let x= x1,x2;
// let y=y1,y2;
// let L=((x1-x2)**2+(y1-y2**2))**0.5;

// TODO Begin10. A, B va C sonlari berilgan. A ni qiymati B ga, B ni qiymati C ga va C ni qiymati A ga almashtirilsin. A, B va C ning yangi qiymatilari ekranga chiqarilsin.

// var A=10;
// var B=20;
// var C=30;
// var D=C;
// var K=B;
// var B=A;
// var A=C;
// var C=K;

// console.log(`${A}, ${B}, ${C}`);

// TODO Begin11. x ning qiymati berilganda y funksiyaning qiymati aniqlansin.

// let x=prompt("xni qiymatini kiriting");
// let y=4*(x-6)**6-7*(x-3)**3+2;
// console.log(y);

// TODO Begin12. A soni berilgan. A ning darajalarini aniqlovchi programma tuzilsin. A^3‚ A^6‚ A^9, A^15

// let A=prompt("A sonini kiriting");
// let a3=A**3;
// let a6=A**6;
// let a9=A**9;
// let a15=A**15;

// console.log(`${a3}, ${a6}, ${a9}, ${a15}`);

// TODO Begin13. Temperatura Tf (farengeyt) da berilgan. Temperatura qiymatini Tc (gradus selsiy) ga o`tkazuvchi programma tuzilsin.

// let Tf=prompt(`Tfni kiritng:`);
// let Tc=((Tf-32)*5)/9;
// console.log(`${Tc}`);

// TODO Begin14. X kg shokolad A so`m turadi va Y kg konfet B so`m turadi. 1 kg shokolad 1 kg konfetdan qancha qimmat turishini aniqlovchi programma tuzilsin.

// let X=prompt("shokolad massasini kiriting:");
// let A=prompt("shokolad narxini kiriting:");
// let Y=prompt("Konfet massasini kiriting:");
// let B=prompt("Konfet narxini kiriting:");
// let s=A/X;
// let k=B/Y;
// console.log(` 1kg Shokolad ${s} so'm turadi. 1kg Konfet ${k} so'm turadi.`)

// TODO Begin15. Abdulaziz X kg olmani A so’mdan, Y kg olmani B so’mdan sotib oldi. Abdulaziz jami qancha savdo qilgan?

// let X = prompt("Olma massasini kiriting:");
// let A = prompt("Olma narxini kiriting:");
// let Y = prompt("Olma massasini kiriting:");
// let B = prompt("Olma narxini kiriting:");

// let total=X*A+Y*B;
// console.log(`Abdulaziz jami ${total} so'm savdo qilgan.`);

// TODO Integer1. Uch xonali son berilgan. Oldin uni birliklar xonasidagi raqamni so`ng o`nliklar xonasidagi raqamni chiqaruvchi programma tuzilsin.

// let a=628;
// let k=a%10;
// let n=a%100;
// let z=(n-k)/10;
// console.log(`${k}, ${z}`);

// TODO Integer2. Uch xonali son berilgan. Uning raqamlar yig`indisini aniqlovchi programma tuzilsin.

// let a = 748;
// let k = a % 10;
// let n = a % 100;
// let z = (n - k) / 10;
// let m=(a-n)/100;
// let summa=k+z+m;
// console.log(`${summa}`);

// TODO Integer3. Uch xonali son berilgan. Uning raqamlarini teskari tartibda yozishdan hosil bo`lgan sonni aniqlovchi program tuzilsin.

// let a = 862;
// let k = a % 10;
// let n = a % 100;
// let z = (n - k) / 10;
// let m = (a - n) / 100;
// let y=k*100+10*z+m;
// console.log(`${y}`);

// TODO Integer4. Uch xonali son berilgan. Uning o`nliklar xonasidagi raqam bilan yuzliklar xonasidagi raqamni almashtirishdan hosil bo`lgan sonni aniqlovchi programma tuzilsin.

// let a = 921;
// let k = a % 10;
// let n = a % 100;
// let z = (n - k) / 10;
// let m = (a - n) / 100;
// let y=z*100+m*10+k;
// console.log(`${y}`);

// TODO Integer5. Uch xonali son berilgan. Uning o`nliklar xonasidagi raqam bilan birliklar xonasidagi raqamni almashtirishdan hosil bo`lgan sonni aniqlovchi programma

// let a = 768;
// let k = a % 10;
// let n = a % 100;
// let z = (n - k) / 10;
// let m = (a - n) / 100;
// let y=m*100+k*10+z;
// console.log(`${y}`);

// TODO Integer6. 999 dan katta bo`lgan son berilgan. Bir marta bo`lib butunni va bo`lib qoldiqni olish operatsiyasidan foydalanib berilgan sonni mingliklar xonasidagi sonni aniqlovchi programma tuzilsin.

// let a = 98123;
// let k = a % 10000;
// let n = k % 1000;
// let z = (k - n) / 1000;
// console.log(`${z}`);

// TODO Integer7. Kun boshidan boshlab N sekund vaqt o'tti. Kun boshidan boshlab qancha minut to'la o`tganligini aniqlovchi programma tuzilsin.

// let N=prompt(`Kun boshidan beri qancha sekund o'tganligini kiriting:`);
// let M=N/60;
// console.log(`Kun boshidan beri ${M} minut vaqt o'tdi.`)

// TODO Integer8. Kun boshidan boshlab N sekund vaqt o'tti. Kun boshidan boshlab qancha to'la soat o`tganligini aniqlovchi programma tuzilsin.


// let N=prompt(`Kun boshidan beri qancha sekund o'tganligini kiriting:`);
// let S=N/3600;
// console.log(`Kun boshidan beri ${S} soat vaqt o'tdi.`);

// TODO Integer9. Kun boshidan boshlab N sekund vaqt o`tti. Kun boshidan boshlab qancha minut va sekund o'tganini aniqlovchi programma tuzilsin.

// let N=prompt(`Kun boshidan beri qancha  sekund o'tganligini kiriting:`);
// let M=N%60;
// let D=(N-M)/60;
// console.log(`Kun boshidan beri ${D} daqiqa ${M} sekund vaqt o'tdi.`);

// TODO Integer10. Kun boshidan boshlab N sekund vaqt o`tti. Kun boshidan boshlab qancha soat va sekund o'tganini aniqlovchi programma tuzilsin.

// const N=Number(prompt("Kun boshidan beri necha sekund o'tdi"))
// const hours = Math.floor(N / 3600);
// const seconds = N % 60;  
// console.log(`Kun boshidan beri ${hours} soat ${seconds} sekund o'tdi.`);



