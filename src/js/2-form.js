const form = document.querySelector(".massage-form")
form.addEventListener("submit", handlerSubmit)

function handlerSubmit(event){
event.preventDefault()

  const userEmail = event.target.elements.email.value;
  const userMessage = event.target.elements.message.value;

  

  // if (email === "" || message === ""){
  //   alert("all form fields must be filled in")
  // }else{
    console.log(userEmail);
    console.log(userMessage);
    const user = {
      email: userEmailmail,
      massage: userMassage
    }
    console.log(user);
  }
// }