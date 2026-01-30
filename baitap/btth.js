let userName=prompt("Nhập tên người dùng :");
let role=prompt("Nhập vai trò admin || student || guest");
let account_balance=prompt("nhập số dư tài khoản");
let card_status=prompt("Nhập trạng thái thẻ");
let date=prompt("Số ngày quá hạn trả sách ");

if(role=="admin"){
    console.log(`chào ${role} bạn có toàn quyền hệ thống`);
}else if(role=="student"){
    console.log(`chapf${role} bạn có thể mượn sách `);
}else if(role=="guest"){
    console.log(`chào ${role} bạn chỉ có thể đọc sách tại chỗ`);
}else {
    console.log("lỗi vai trò");
}

let check=userName!=null && (role=="admin"|| role=="student") && account_balance>0
&& card_status=="true";
if(check){
    console.log("đủ diều kiện");
} else{
    console.log("không đủ điều kiện");
}

if(date=0){
    console.log("cảm ơn bạn trả đúng hạn ");
} else if(date>=1&&date<=5){
    console.log("tổng tiền phạt",date*5000);
} else if(date<=10){
    console.log("tổng tiền phạt", date*10000);
} else if(date>10){
    console.log("Phạt 200.000, khoá tài khoản ");
    card_status=false;
}else{
    console.log(`${date} không hợp lệ!`);
}