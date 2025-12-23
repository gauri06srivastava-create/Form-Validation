const submitbtn=document.getElementById('submitbtn');
const nameError=document.getElementById('nameError');
const emailError=document.getElementById('emailError');
const passError=document.getElementById('passError');

submitbtn.addEventListener('click',(e)=>
{
    e.preventDefault();

    let nameValid = validatename();
    let emailValid = validateemail();
    let passValid = validatepass();
    
if (nameValid && emailValid && passValid)
{
    alert("Form submitted successfully");
}
});


function validatename()
{
    let name=document.getElementById('name').value.trim();
    let icon=nameError.previousElementSibling;
    if(name.length===0)
    {
        nameError.innerHTML="Name is important";
        icon.classList.remove('fa-check');
        icon.classList.add('fa-xmark');
        return false;
    }

    if(!name.match(/^[A-Za-z]+(?:\s[A-Za-z]+)+$/))
    {
        nameError.innerHTML="Write full name";
        icon.classList.remove('fa-check');
        icon.classList.add('fa-xmark');
        return false;
    }
    nameError.innerHTML="";
    icon.classList.remove('fa-xmark');
        icon.classList.add('fa-check');
    return true;
}


function validateemail()
{
    let email=document.getElementById('email').value.trim();
    let icon=emailError.previousElementSibling;
    if(email.length===0)
    {
        emailError.innerHTML="Email is important";
        icon.classList.remove('fa-check');
        icon.classList.add('fa-xmark');
        return false;
    }

    if(!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/))
    {
        emailError.innerHTML="Enter valid email";
        icon.classList.remove('fa-check');
        icon.classList.add('fa-xmark');
        return false;
    }
    emailError.innerHTML="";
    icon.classList.remove('fa-xmark');
        icon.classList.add('fa-check');
    return true;
}


function validatepass()
{
    let pass=document.getElementById('password').value.trim();
    let icon=passError.previousElementSibling;
    if(pass.length===0)
    {
        passError.innerHTML="Password is important";
        icon.classList.remove('fa-check');
        icon.classList.add('fa-xmark');
        return false;
    }

    if(!pass.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/))
    {
        passError.innerHTML="Password must be at least 8 chars, include uppercase, lowercase & number";
        icon.classList.remove('fa-check');
        icon.classList.add('fa-xmark');
        return false;
    }
    passError.innerHTML="";
    icon.classList.remove('fa-xmark');
        icon.classList.add('fa-check');
    return true;
}