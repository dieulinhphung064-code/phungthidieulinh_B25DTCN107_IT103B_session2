let BookName = prompt("Nhập tên sách: ");
let AuthorName = prompt("Nhập tên tác giả: ");
let YearOfPublication = parseInt(prompt("Nhập năm xuất bản: "));

if (YearOfPublication === new Date().getFullYear()) {
    console.log("Đây là sách mới");
} else if (new Date().getFullYear() - YearOfPublication <= 5) {
    console.log("Sách khá mới!!");
} else {
    console.log("Đây là sách cũ");
}