const galleryImage = document.getElementById('galleryImage');

const previousButton = document.getElementById('previousButton');
const nextButton = document.getElementById('nextButton');

const images = [
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1782496723661-a8c87d3c953a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8',
  'https://images.unsplash.com/photo-1782541949788-4c6530b98013?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0fHx8ZW58MHx8fHx8',
  'https://images.unsplash.com/photo-1782043151372-1ddca988adf9?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxOHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1783341239173-737c6a7fbe49?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzMHx8fGVufDB8fHx8fA%3D%3D',
];

const onNext = () => {
  const currentIndex = images.indexOf(galleryImage.src);
  // 0 + 1 % 5 = 1
  // 1 + 1 % 5 = 2
  // 2 + 1 % 5 = 3
  // 3 + 1 % 5 = 4
  // 4 + 1 % 5 = 0

  const nextIndex = (currentIndex + 1) % images.length;
  galleryImage.src = images[nextIndex];
};

const onPrevious = () => {
  const currentIndex = images.indexOf(galleryImage.src);

  //( 0 - 1 + 5) % 5 =  4
  // (4 - 1 + 5) % 5 = 3
  // (3 - 1 + 5) % 5 = 2
  // (2 - 1 + 5) % 5 = 1
  // (1 - 1 + 5) % 5 = 0
  const previousIndex = (currentIndex - 1 + images.length) % images.length;

  galleryImage.src = images[previousIndex];
};

nextButton.addEventListener('click', onNext);
previousButton.addEventListener('click', onPrevious);
