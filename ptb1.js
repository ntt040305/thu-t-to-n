function phuongTrinhBac1(a,b){
if (a>0){
    let x= -b/a;
    return `Phuong trinh co mot nghiem ${x}`;
} else if (a == 0){
    return `Phuong trinh vo nghiem`;
}
}
let a= parseInt(prompt("Nhap so a"));
let b= parseInt(prompt("Nhap so b"));
console.log(phuongTrinhBac1(a,b));

