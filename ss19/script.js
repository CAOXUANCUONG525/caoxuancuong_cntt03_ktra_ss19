
let nameInput = document.getElementById("name");
let usernameInput = document.getElementById("username");
let passwordInput = document.getElementById("password");
let passwordconfirmInput= document.getElementById("confirmPassword")
let submitButton = document.getElementById("submit");

submitButton.addEventListener("click", function() {
    let name = nameInput.value.trim();
    let username = usernameInput.value.trim();
    let password = passwordInput.value.trim();
    if (name === "" || username === "" || password === "") {
        alert("Vui lòng điền đầy đủ thông tin");
        return;
    }
    if (username.length < 4) {
        alert("Tên đăng nhập phải có ít nhất 4 ký tự");
        return;
    }
    if (password.length < 6) {
        alert("Mật khẩu phải có ít nhất 6 ký tự");
        return;
    }
     if (password !== confirmPassword) {
      alert("Mật khẩu và Xác nhận mật khẩu phải giống nhau");
       return;
    }
    alert("Đăng ký thành công!");
});
 let userNew =  {
    fullname:namePerson.value ,
    username:userName.value ,
    passwork:inputPaswork.value,

 };


 





 
