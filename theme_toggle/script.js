const themeToggleButton = document.getElementById('themeToggleButton');
const themeStatusText = document.getElementById('themeStatusText');
const themePage = document.getElementById('themePage');

// function to toggle theme
let theme = 'light';
const onToggleTheme = () => {
  if (theme === 'light') {
    themePage.classList.add('dark');
    themeStatusText.textContent = 'Dark Mode';
    themeToggleButton.textContent = 'Switch to Light Mode';
    theme = 'dark';
  } else {
    themePage.classList.remove('dark');
    themeStatusText.textContent = 'Light Mode';
    themeToggleButton.textContent = 'Switch to Dark Mode';
    theme = 'light';
  }
};

themeToggleButton.addEventListener('click', onToggleTheme);
