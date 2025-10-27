const createForm = document.querySelector('.login-form');

createForm.addEventListener("submit", (event) => {
    event.preventDefault();
const emailInput = createForm.querySelector('input[type = "email"]');
const passwordInput = createForm.querySelector('input[type = "password"]');
const email = emailInput.value.trim(); 
const password = passwordInput.value.trim(); 
    if (email === '' || password === '') {
        alert('All form fields must be filled in')
        return;
    };
        console.log({ email, password });
    createForm.reset();
});

createForm.classList.add('js_form_task_4');
const labelsEl = createForm.querySelectorAll('label');
labelsEl.forEach(el => { el.classList.add('js_form_task_4') });
const emailEl = createForm.querySelector('input[type = "email"]');
const passwordEl = createForm.querySelector('input[type = "password"]');
emailEl.classList.add('js_emAndPass_task_4');
passwordEl.classList.add('js_emAndPass_task_4');
const btnEl = createForm.querySelector('button');
btnEl.classList.add('js_btn_task_4');