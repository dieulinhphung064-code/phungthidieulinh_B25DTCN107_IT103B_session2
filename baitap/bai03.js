let a=prompt("Nhập tên sách :");
console.log("Tên sách:",a);
let b=prompt("Nhập thể loại sách :");
console.log("Thể loại sách:",b);
switch(b){
    case"Khoa học":
    console.log("Sách này có trong thư viện");
    break;
    case"Lịch sử":
    consolo.log("Sách đã được mượn");
    break;
    case"Văn học":
    console.log("sách nầy có thể đọc giải trí");
    break;
    case"Truyện":
    console.log("sách nầy có thể đọc giải trí");
    break;
    default:
    console.log("Hiện sách không có sẵn");
    break;
}