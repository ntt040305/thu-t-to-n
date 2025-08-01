
function phuongTrinhBac2(a ,b, c){
let delta = (b*b)-(4*a*c)
if (delta>0) {
    let x1= ((-b) - (Math.sqrt (delta))) / (2*a);
    let x2= ((-b) + (Math.sqrt (delta))) / (2*a);
    return `Phuong trinh co 2 nghiem phan biet: x1 = ${x1} va x2 = ${x2}`;
    } else if (delta==0) {
    let x1= (-b)/(2*a);
    let x2= (-b)/(2*a);
    return `Phuong trinh co nghiem kep: x1 = x2 = ${x2}`;
    } else{
        return`Phuong trinh vo nghiem`;
    }

}

let a= parseInt(prompt("Nhap so a"));
let b= parseInt(prompt("Nhap so b"));
let c= parseInt(prompt("Nhap so c"));

console.log (phuongTrinhBac2(a,b,c));


    
