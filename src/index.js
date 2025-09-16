import './styles.css';
document.addEventListener('DOMContentLoaded', () => {
    const favoriteButton = document.getElementById('favoriteButton');
    const heartOutline = document.getElementById('heartOutline');
    const heartSolid = document.getElementById('heartSolid');

    let isFavorite = false; // Изначальное состояние

    favoriteButton.addEventListener('click', () => {
        isFavorite = !isFavorite; // Переключаем состояние

        if (isFavorite) {
            heartOutline.classList.add('hidden');
            heartSolid.classList.remove('hidden');
        } else {
            heartOutline.classList.remove('hidden');
            heartSolid.classList.add('hidden');
        }
    });
});

const search = document.getElementById('search');
search.addEventListener('blur', () => {
    search.value = '';
});

const    mobileToggle =document.getElementById('mobile-toggle');
const    closeToggle =document.getElementById('close-toggle');
const mobileMenu=document.getElementById('mobile-menu');

mobileToggle.addEventListener('click', e => {
    if (mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('flex');
        document.body.classList.add("overflow-hidden");
    }  else {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        document.body.classList.remove("overflow-hidden");
    }
});

closeToggle.addEventListener('click', e => {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
    document.body.classList.remove("overflow-hidden");
});