console.log('Hello World!');
const h1 = 'I love JavaScript';
const img = '../assets/img.jpg';

const createElementToDo = (img, h1) => {
  const todoElem = document.createElement('div'); // Define todoElem as a div or another element
  const h1_Elem = document.createElement('h1');
  const Img_Elem = document.createElement('img');
  Img_Elem.src = img;
  h1_Elem.textContent = h1;
  todoElem.append(Img_Elem, h1_Elem);
  return todoElem;
};

const app = document.querySelector('#app');
app.append(createElementToDo(img, h1));
