const mainButton = document.querySelector('.main-button');
const memoriesSection = document.querySelector('.memories');

mainButton.addEventListener('click', () => {
    window.scrollTo({top: window.innerHeight, behaviour: 'smooth', })
})