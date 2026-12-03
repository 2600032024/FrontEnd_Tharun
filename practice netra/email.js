function validation() {
    
    let username= document.getElementById("username").value;
    let password= document.getElementById("password").value;
    let email= document.getElementById("email").value;
    document.getElementById("usererror").inner
}HTML= "";
    document.getElementById("passwordError").innerHTML= "";
    document.getElementById("emailError").innerHTML= "";    






    let valid=true;
    let userPattern= /^[A-Za-z][A-Za-z0-9_.]{7,}$/;

    if(!userPattern.test(username)){
        document.getElementById("userError").innerHTML= "Username must start with alphabet and have minimum 8 characters";
        valid= false;
    }

  let passwordPattern= /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if(!passwordPattern.test(password)){
        document.getElementById("passwordError").innerHTML= "Password must contain at least one lowercase letter, one uppercase letter, one digit, and one special character";
        valid= false;
    } 

    let emailPattern= /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(!emailPattern.test(email)){
        document.getElementById("emailError").innerHTML= "Please enter a valid email address";
        valid= false;
    }
    
    if(valid){
     document.getElementById("result").innerHTML= "Form submitted successfully!";
     document.getElementById("result").className= "success";
    }
    <script src="email.js"></script>
    
    