let a =prompt("Nhập tên sánh");
let b =prompt("Nhập tên người mượn");
let c =prompt("Nhập mức độ yêu thích (giá trị từ 1->5)");
if(c>4&&c<=5){
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
} else if(c===3){
    console.log("Sách này khá ổn, có thể mượn");
} else if(c<2&&c>=1){
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
} else{
   console.log("Thông số không hợp lệ");
}