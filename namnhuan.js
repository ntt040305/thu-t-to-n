function tinhNamNhuan (nam){
    if (nam%4===0 || nam%400===0){
        return `năm ${nam} là năm nhuận `;
    } else {
        return `năm ${nam} không phải là năm nhuận `;
    }
}

function tinhThang (thang,nam){
    if (thang===4 || thang===6 || thang===9 || thang===11 ) {
        return ` tháng ${thang} có 30 ngày `;
    } else if ( thang===2 ) {
         if (nam % 4 ===0 || nam % 400===0){
            return `tháng 2 có 29 ngày`;
         } else {
           
            return` tháng 2 có 28 ngày`;}

         }
         else {
            return `tháng ${thang} có 31 ngày`;
         }
         }
    
         
        let ngay= parseInt(prompt("Nhap so ngay"));
        let thang= parseInt(prompt("Nhap so thang"));
        let nam= parseInt(prompt("Nhap so nam"));

        console.log (tinhNamNhuan (nam) );
        console.log (tinhThang (thang,nam));
