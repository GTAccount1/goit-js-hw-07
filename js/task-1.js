const ulCategories = document.querySelector('ul#categories');
console.log(`Nums of categories: `, ulCategories.childElementCount);

const liItems = ulCategories.querySelectorAll('li.item');
liItems.forEach(liItem => {
    console.log('Category: ', liItem.querySelector('h2').textContent);
    console.log('Elements: ', liItem.querySelector('ul').childElementCount);
    liItem.classList.add('js_li_task_1');
    liItem.querySelector('h2').classList.add('js_h2_task_1');
    liItem.querySelector('ul').classList.add('js_ul_task_1');
    const categoryEl = liItem.querySelectorAll('li');
    categoryEl.forEach(el => { el.classList.add('js_el_task_1'); });
   
});
