const themeButton = document.querySelector('#theme-button');

themeButton.addEventListener('click', () => {
  document.body.classList.toggle('warm');
  themeButton.textContent = document.body.classList.contains('warm')
    ? 'Switch back'
    : 'Switch mood';
});
