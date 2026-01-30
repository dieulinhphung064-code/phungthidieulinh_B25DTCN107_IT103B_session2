let a = prompt("Nhập tên sách :");
let b = prompt("Nhập tên người mượn:");
let c = prompt("Nhập tình trạng sách (có sẵn / đã mượn / không có sẵn ):");
let d = prompt("Nhập số ngày mượn :"); 
let e=true;
  if(c==="có sẵn"&& e){
    console.log("Chúc mừng, bạn có thể mượn sách này");
} else if(c==="đã mượn"&& d<30){
    if(e){
        console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
    } else {
        console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
    }
} else if(c==="không có sẵn"){
        console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
} else {
        console.log("Thông tin không hợp lệ, vui lòng nhập lại");
}