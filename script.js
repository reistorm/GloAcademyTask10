const books = document.querySelectorAll('.book')
const link = books[4].querySelector('a')
const body = document.querySelector('body')
const promo = document.querySelector('.adv')


books[0].before(books[1])
const book6 = books[2].cloneNode(true)
books[2].replaceWith(books[4])
books[5].after(book6)

body.style.backgroundImage = "url('image/you-dont-know-js.jpg')"

link.innerHTML = 'Книга 3. this и Прототипы Объектов'
promo.remove()

// Книга 5
const list5 = books[5].querySelector('ul')

const liIntro = list5.children[0]; // Введение
const liPreface = list5.children[1]; // Предисловие
const liG4 = list5.children[2]; // Глава 4
const liG2 = list5.children[3]; // Глава 2
const liG3 = list5.children[4]; // Глава 3
const liAppA = list5.children[5]; // Приложение A
const liG5 = list5.children[6]; // Глава 5
const liG6 = list5.children[7]; // Глава 6
const liAppB = list5.children[8]; // Приложение B
const liG1 = list5.children[9]; // Глава 1
const liAppC = list5.children[10]; // Приложение C

liPreface.insertAdjacentElement('afterend', liG1);
liG1.insertAdjacentElement('afterend', liG2);
liG2.insertAdjacentElement('afterend', liG3);
liG3.insertAdjacentElement('afterend', liG4);
liG4.insertAdjacentElement('afterend', liG5);
liG5.insertAdjacentElement('afterend', liG6);

// Книга 2
const list2 = books[0].querySelector('ul')

const listIntro = list2.children[0]; // Введение
const listPreface = list2.children[1]; // Предисловие
const listAppC = list2.children[2]; // Приложение C
const listG1 = list2.children[3]; // Глава 1
const listG4 = list2.children[4]; // Глава 4
const listG5 = list2.children[5]; // Глава 5
const listG2 = list2.children[6]; // Глава 2
const listAppA = list2.children[7]; // Приложение A
const listG3 = list2.children[8]; // Глава 3
const listAppB = list2.children[9]; // Приложение B
const listAppD = list2.children[10]; // Приложение D

listPreface.insertAdjacentElement('afterend', listG1);
listG1.insertAdjacentElement('afterend', listG2);
listG2.insertAdjacentElement('afterend', listG3);
listG3.insertAdjacentElement('afterend', listG4);
listG4.insertAdjacentElement('afterend', listG5);
listG5.insertAdjacentElement('afterend', listAppA);
listAppA.insertAdjacentElement('afterend', listAppB);
listAppB.insertAdjacentElement('afterend', listAppC);
listAppC.insertAdjacentElement('afterend', listAppD);


// в шестой книге добавить главу “Глава 8: За пределами ES6” и поставить её в правильное место

const ulBook6 = book6.querySelector('ul')
const newLi = document.createElement('li')
newLi.textContent = 'Глава 8: За пределами ES6'
const itemsBook6 = ulBook6.querySelectorAll('li')

itemsBook6.forEach((item) => {
    if (item.textContent.trim() === 'Глава 7: Метапрограммирование') {
        insertBeforeNode = item.nextElementSibling
    }
});

if (insertBeforeNode) {
    ulBook6.insertBefore(newLi, insertBeforeNode);
} else {
    ulBook6.appendChild(newLi);
}