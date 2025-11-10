function sendMail(){
    let parms={
        name: document.getElementById("name").value,
        email : document.getElementById("email").value,
        subject : document.getElementById("subject").value,
        phone : document.getElementById("phone").value,
        message : document.getElementById("message").value,
    }
    emailjs.send("service_8mg0s3f,template_1craxmr",parms).then(alert("Email sent successfully"))
}