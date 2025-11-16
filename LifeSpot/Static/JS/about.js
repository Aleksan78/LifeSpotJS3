
///*
//* Оставить комментарий
//*
//* */
//function getComment() {
//    // Создаем объект обычного комментария
//    let comment = {};

//    // Запросим имя
//    comment.author = prompt("Как вас зовут?");
//    if (comment.author == null) {
//        return;
//    }

//    // Запросим текст
//    comment.text = prompt("Оставьте отзыв");
//    if (comment.text == null) {
//        return;
//    }

//    // Сохраним текущее время
//    comment.date = new Date().toLocaleString();

//    // Запросим, хочет ли пользователь оставить полноценный отзыв или это будет обычный комментарий
//    let enableLikes = confirm("Разрешить пользователям оценивать ваш отзыв?");

//    if (enableLikes) {
//        // Создадим для отзыва новый объект из прототипа - комментария
//        let review = Object.create(comment);
//        // и добавим ему нужное свойство
//        review.rate = 0;

//        // Добавляем отзыв с возможностью пользовательских оценок
//        writeReview(review);
//    } else {
//        // Добавим простой комментарий без возможности оценки
//        writeReview(comment);
//    }
//}

/*
* Конструктор, через который создаётся комментарий
*
* */
function Comment() {
    // Запросим имя
    this.author = prompt("Как вас зовут?");
    if (this.author == null) {
        this.empty = true;
        return;
    }

    // Запросим текст
    this.text = prompt("Оставьте отзыв");
    if (this.text == null) {
        this.empty = true;
        return;
    }

    // Сохраним текущее время
    this.date = new Date().toLocaleString();
}

/*
* Оставить комментарий
*
* */
function addComment() {
    // Создаём комментарий через конструктор
    let comment = new Comment();

    // проверяем, успешно ли пользователь осуществил ввод
    if (comment.empty) {
        return;
    }

    // Запросим, хочет ли пользователь оставить полноценный отзыв или это будет обычный комментарий
    let enableLikes = confirm("Разрешить пользователям оценивать ваш отзыв?");

    if (enableLikes) {
        // Создадим для отзыва новый объект из прототипа комментария
        let review = Object.create(comment);
        // и добавим ему нужное свойство
        review.rate = 0;

        // Добавляем отзыв с возможностью пользовательских оценок
        writeReview(review);
    } else {
        // Добавим простой комментарий без возможности оценки
        writeReview(comment);
    }
}

/*
* Запишем объект на страницу
*
* */
const writeReview = review => {
    let likeCounter = "";

    //// Проверяем, является ли объект отзывом
    //if (review.hasOwnProperty("rate")) {
    //    likeCounter += ' <b style="color: chocolate">Рейтинг:</b> ' + review.rate;

    //}

    // Проверяем, является ли объект отзывом
    if (review.hasOwnProperty("rate")) {
        // создаём уникальный ID для кнопки
        const id = Math.random().toString(36).substring(2, 9);

        // вместо текста рейтинга добавляем кнопку лайка ❤️
        //likeCounter = ` <button id="${id}" onclick="addLike(this.id)">❤️ ${review.rate}</button>`;
        likeCounter = ` <button id="${id}" style="border:none; background:none; cursor:pointer;" onclick="addLike(this.id)">❤️ ${review.rate}</button>`;

    }
    // Запишем результат
    document.getElementsByClassName("reviews")[0].innerHTML +=
        '    <div class="review-text">\n' +
        `<p><i><b>${review["author"]}</b> ${review["date"]}${likeCounter}</i></p>` +
        `<p>${review["text"]}</p>` +
        "</div>";
};

/*
* Добавляем лайк
*
* */
function addLike(id) {
    // находим элемент по ID
    let button = document.getElementById(id);

    if (!button) return;

    // извлекаем текущее значение (число после сердечка)
    let current = parseInt(button.textContent.replace(/[^0-9]/g, "")) || 0;

    // увеличиваем на 1
    button.textContent = `❤️ ${current + 1}`;
}


let currentSlide = 0;

function showSlide(index) {
    const slides = document.querySelectorAll('.slider img');

    // если вышли за пределы — вернуться к началу
    if (index >= slides.length) index = 0;
    if (index < 0) index = slides.length - 1;

    // скрыть все слайды
    slides.forEach(slide => slide.classList.remove('active'));

    // показать нужный
    slides[index].classList.add('active');

    currentSlide = index;
}

// автоматическое переключение слайдов
setInterval(() => {
    showSlide(currentSlide + 1);
}, 2000);  // 1 раз в 2 секунды

// показываем первый слайд при загрузке
document.addEventListener('DOMContentLoaded', () => showSlide(0));
