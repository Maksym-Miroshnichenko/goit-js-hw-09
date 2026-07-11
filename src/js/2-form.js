const formData = {
  email: "",
  message: "",
}

const form = document.querySelector(".feedback-form")
form.addEventListener("submit", handlerSubmit)
form.addEventListener("input", handlerInput);

const savedData = JSON.parse(localStorage.getItem("feedback-form-state"))

if (savedData){
  formData.email = savedData.email;
  formData.message = savedData.message;
  form.elements.email.value = savedData.email;
  form.elements.message.value = savedData.message;
}

function handlerInput(event) {
  const { name, value } = event.target;
  formData[name] = value.trim()
  localStorage.setItem("feedback-form-state", JSON.stringify(formData));
}

function handlerSubmit(event){
  event.preventDefault()
  if (formData.email === "" || formData.message === ""){
    alert("Fill please all fields")
  }else{
    console.log(formData);
    localStorage.removeItem("feedback-form-state");
    formData.email = "";
    formData.message = "";
    form.reset();
  }
}



