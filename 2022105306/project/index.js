function login123(){
    window.location.href="flightbookingform.html";
}
function generateCaptcha()
{
    var captcha='';
    var characters='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+<>:;"?/,`';
    for(var i=0;i<6;i++)
    {
        captcha += characters.charAt(Math.floor(Math.random()*characters.length));
    }
    document.getElementById('captcha').textContent = captcha;
}
function checkCaptcha(){
    var userInput = document.getElementById('userInput').value;
    var captcha = document.getElementById('captcha').textContent;
    if(userInput===captcha)
    {
        alert('CAPTCHA correct!');
        generateCaptcha();

    }

}
window.onload=generateCaptcha;
document.getElementById('reverseButton').addEventListener('click',reverseSelection);
function updateTimer(){
    var now = new Date();
    var date = now.toDateString();
    var time = now.toLocaleTimeString();
    document.getElementById('timer').innerHTML='Date'+date+'<br>Time:'+time;
}
setInterval(updateTimer,1000);