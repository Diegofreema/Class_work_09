const inputField = document.getElementById('passwordField');
const button = document.getElementById('togglePasswordButton');

// this is to show the password or hide it
const onToggleInput = () => {
  if (inputField.type === 'password') {
    inputField.type = 'text';
    button.innerText = 'Hide';
  } else if (inputField.type === 'text') {
    inputField.type = 'password';
    button.innerText = 'Show';
  }
};

button.addEventListener('click', onToggleInput);
