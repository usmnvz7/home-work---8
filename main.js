const palitra = document.querySelectorAll('[class]')

const items = document.querySelectorAll('.item')

const body = document.querySelector('body')

// Добавляет цвет к палитре без style.css и меняет цвет элеметнов с классом .item
palitra.forEach(item => { //Выбераем элементы с классами
    item.classList.forEach(cls => { //перебираем все классы и находим тех у кого класс начинается с c-
    if (cls.startsWith('c-')) {
        const color = cls.replace('c-', '')
        item.style.background = color

        item.addEventListener('click', () => {
            items.forEach(it => {
                it.style.background = color
            })
        })
    }
    }); 
});

//Добавляет цвет к палитре заднего фона без style.css и меняет задний фон сайта
palitra.forEach(item => {  //Выбераем элементы с классами
    item.classList.forEach(cls => { //перебираем все классы и находим тех у кого класс начинается с bg-
    if (cls.startsWith('bg-')) {
        const color = cls.replace('bg-', '')
        item.style.background = color

        item.addEventListener('click', () => {
        body.style.background = color
        })
    }
    }); 
});