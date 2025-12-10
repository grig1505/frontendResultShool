const tasks = [
    {
        id: '1138465078061',
        completed: false,
        text: 'Посмотреть новый урок по JavaScript',
    },
    {
        id: '1138465078062',
        completed: false,
        text: 'Выполнить тест после урока',
    },
    {
        id: '1138465078063',
        completed: false,
        text: 'Выполнить ДЗ после урока',
    },
];


const createItemTask = (taskId, taskText) => {

  let taskItem = document.createElement('div');
    taskItem.classList.add('task-item');
    taskItem.dataset.taskId = taskId;

  let taskItemMainContainer = document.createElement('div');
    taskItemMainContainer.classList.add('task-item__main-container');
  
  let taskItemMainContent = document.createElement('div');
    taskItemMainContent.classList.add('task-item__main-content');
                                        
  let checkboxForm = document.createElement('form');
    checkboxForm.classList.add('checkbox-form');
  
  let checkboxFormCheckbox = document.createElement('input');
    checkboxFormCheckbox.type = 'checkbox';
    checkboxFormCheckbox.id = `data-${taskId}`;
    checkboxFormCheckbox.classList.add('checkbox-form__checkbox');
  
  let labelForm = document.createElement('label');
    labelForm.htmlFor = `data-${taskId}`;
  
  let taskItemText = document.createElement('span');
    taskItemText.classList.add('task-item__text');
    taskItemText.textContent = taskText;
  
  let taskItemDeleteButton = document.createElement('button');
    taskItemDeleteButton.className = 'task-item__delete-button default-button delete-button';
    taskItemDeleteButton.textContent = 'Удалить';
  
  checkboxForm.append(checkboxFormCheckbox, labelForm);
  taskItemMainContent.append(checkboxForm, taskItemText);
  taskItemMainContainer.append(taskItemMainContent, taskItemDeleteButton);
  taskItem.append(taskItemMainContainer);
  
  return taskItem;
}

const tasksList = document.querySelector('.tasks-list');

tasks.forEach((task) => {
const taksItem = createItemTask(task.id, task.text);
tasksList.append(taksItem);
});


const createTaskBlock = document.querySelector('.create-task-block');
const createTaskBlockInput = document.querySelector('.create-task-block__input');

createTaskBlock.addEventListener('submit', createTaskItem);

function createTaskItem(event) {
   event.preventDefault();
    
   const oldErrors = document.querySelectorAll('.error-message-block');
      oldErrors.forEach(error => error.remove());
  
  const newID = Date.now(); 
  const textInput = createTaskBlockInput.value.trim();
  
  if(!textInput){  
    errorShow('Название задачи не должно быть пустым');
     return;
  }
  
  const doubleTask= tasks.some((task) => task.text === textInput);
  
  if(doubleTask){
    errorShow('Задача с таким названием уже существует.');
    return;
  }

    const taskItem = createItemTask(newID, textInput);  
    
      tasks.push({
        id: String(newID),
        completed: false,
        text: textInput,
      });  
     tasksList.append(taskItem);
     createTaskBlockInput.value = '';
      updateModalLink();
  
  }
  
 function errorShow(text){
    let errorSpan = document.createElement('span');
        errorSpan.classList.add('error-message-block')
        errorSpan.textContent = text;   
          createTaskBlock.append(errorSpan);  
 }

let deleteTask = null;

function createModal(event){

    event.preventDefault();
    let btnItem = event.target.closest('.task-item__delete-button');
    let taskItem = event.target.closest('.task-item');
  
    if(btnItem){
          deleteTask = taskItem;
          
          const modalOverlay = document.createElement('div');
            modalOverlay.className = 'modal-overlay modal-overlay_hidden';
          
          const deleteModal = document.createElement('div');
            deleteModal.classList.add('delete-modal');
          
          modalOverlay.append(deleteModal);
          
          const deleteModalQuestion = document.createElement('h3');
            deleteModalQuestion.classList.add('delete-modal__question');
            deleteModalQuestion.textContent = 'Вы действительно хотите удалить эту задачу?';
          
          const deleteModalButtons = document.createElement('div');
            deleteModalButtons.classList.add('delete-modal__buttons');
          
          deleteModal.append(deleteModalQuestion, deleteModalButtons);
          
          const deleteModalCancelButton = document.createElement('button');
            deleteModalCancelButton.className = 'delete-modal__button delete-modal__cancel-button';
            deleteModalCancelButton.textContent = 'Отмена';
          
          const deleteModalConfirmButton = document.createElement('button');
            deleteModalConfirmButton.className = 'delete-modal__button delete-modal__confirm-button';
            deleteModalConfirmButton.textContent = 'Удалить';
          
          deleteModalButtons.append(deleteModalCancelButton, deleteModalConfirmButton);
          document.body.append(modalOverlay);
          
          modalOverlay.classList.remove('modal-overlay_hidden');
          
          deleteModalButtons.addEventListener('click', modalBtns);
    }
  
}

function modalBtns(event){
  event.preventDefault();
  
   let cancelBtn = event.target.closest('.delete-modal__cancel-button');
   let deleteBtn =  event.target.closest('.delete-modal__confirm-button');
   const modalOverlay = document.querySelector('.modal-overlay');
  
  if(cancelBtn){
    modalOverlay.remove();
    deleteTask = null;
  }
  else if(deleteBtn){
    modalOverlay.remove();
    deleteTask.remove();
    
   let taskId = deleteTask.dataset.taskId;
   let taksIndex = tasks.findIndex(task => task.id === taskId);
    
     if (taksIndex !== -1){
      tasks.splice(taksIndex, 1);   
    }
    
  
    deleteTask = null;
    console.log('tasks modal ',tasks);
  }
}


function updateModalLink(){
  let taskItem = document.querySelectorAll('.task-item');

  taskItem.forEach(item => {
    item.addEventListener('click', createModal)
  });  
}
updateModalLink();
let body = document.body;

let btns = document.querySelectorAll('button');
let isDarkness= false;

  function yesDarkness(){
     body.style.background = '#24292E';  

       btns.forEach(items => {
         items.style.border = '1px solid #ffffff'; 
       });

       taskItem.forEach(items => {
        items.style.color = '#ffffff'; 
        });
    }

  function noDarkness(){
      body.style.background = 'initial';  

       btns.forEach(items => {
         items.style.border = 'none'; 
       });

       taskItem.forEach(items => {
        items.style.color = 'initial'; 
        });
  }

body.addEventListener('keyup', colorChange);

  function colorChange(event){

  if (event.key === "Tab"){
    event.preventDefault();
    isDarkness = !isDarkness;
     
    if(isDarkness){   
      yesDarkness();
    }
    
    else{
      noDarkness();
    }
  

    }

  }