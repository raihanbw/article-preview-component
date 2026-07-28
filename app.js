const btn = document.querySelector('button');
const popup = document.querySelector('.share-popup')
const author = document.querySelector('.author')
const mobileBtn = document.querySelector('.mobile-btn')

btn.addEventListener("click", () => {
    btn.classList.toggle('active')
    popup.classList.toggle('show');
    author.classList.toggle('hide')
});

mobileBtn.addEventListener('click', () => {
    mobileBtn.classList.toggle('active');
    popup.classList.toggle('show');
});
