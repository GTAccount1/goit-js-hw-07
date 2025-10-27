const textInput = document.querySelector('input#name-input');
const textOutput = document.querySelector('span#name-output');
textInput.addEventListener("input", (event) => {
  const value = event.currentTarget.value.trim();
  textOutput.textContent = value === "" ? "Anonymous" : value;
});

textInput.classList.add('js_input_task_3');
textOutput.classList.add('js_output_task_3');
textOutput.parentElement.classList.add('js_output_task_3');