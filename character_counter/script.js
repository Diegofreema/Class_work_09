const messageInput = document.getElementById('messageInput');
const characterCount = document.getElementById('characterCount');

// track the count of the character in the input as the user types
const onUpdateCount = (e) => {
  if (e.target.value.length === 0) {
    characterCount.textContent = 0;
  } else {
    characterCount.textContent = e.target.value.length;
  }

  console.log({ target: e.target });
};

messageInput.addEventListener('input', (e) => onUpdateCount(e));
