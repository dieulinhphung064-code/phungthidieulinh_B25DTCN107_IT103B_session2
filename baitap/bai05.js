let bookName = prompt("Tên sách: ");
let bookStatus = prompt("Trạng thái sách(có sẵn/đã mượn)").toUpperCase().trim();
let yearOfPublication = parseInt(prompt("Năm xuất bản: "));
let bookYear = new Date().getFullYear() - yearOfPublication;

if (bookStatus === "CÓ SẴN") {
    if (bookYear <= 5 && bookYear > 0) {
        console.log("Sách này mới và có sẵn để mượn");
    } else if (bookYear > 5) {
        console.log("Sách này có sẵn nhưng đã lâu năm");
    } else {
        console.log("Năm xuất bản không hợp lệ");
    }
} else {
    if (bookYear <= 10 && bookYear > 0) {
        console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
    } else if (bookYear > 10) {
        console.log("Sách này đã mượn và khá cũ");
    } else {
        console.log("Năm xuất bản không hợp lệ");
    }
}