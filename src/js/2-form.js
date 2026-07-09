const form = document.querySelector(".massage-form")
form.addEventListener("submit", handlerSubmit)

function handlerSubmit(event){
event.preventDefault()

  const email = event.target.elements.email.value;
  const message = event.target.elements.message.value;

  console.log(email);
  console.log(message);

  if (email === "" || message === ""){
    
  }
}