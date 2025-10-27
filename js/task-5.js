function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const bodyColor = document.querySelector('body');
const btnChangeColor = document.querySelector('button.change-color');
const spanColor = document.querySelector('span.color');
btnChangeColor.addEventListener("click", (event) => {
  spanColor.textContent = getRandomHexColor();
  bodyColor.style.backgroundColor = spanColor.textContent;
});

btnChangeColor.classList.add('js_btn_task_5');
// spanColor.classList.add('js_text_task_5');
spanColor.parentElement.classList.add('js_text_task_5');
