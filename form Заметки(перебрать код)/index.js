 
function generateUniqueId() {
    const timestamp = Date.now().toString(36); 
    const randomNum = Math.random().toString(36).substr(2, 5); 
    return `${timestamp}-${randomNum}`;
} 
 
const form = document.querySelector("form");
const tasks = [];

form.addEventListener("submit", (event) => {
   event.preventDefault();  
   //console.log(event);
   const errorText = document.querySelector('.error-message-block');
   const inputText = event.target[0].value.trim();

   const validationResult = validateTask(inputText);
   if (!validationResult.isValid) {
       errorText.innerHTML = validationResult.message;
       return;
   }else{
    errorText.innerHTML = '';
   }

   const uniqueId = generateUniqueId();
   const taskObj = {id: uniqueId ,  completed: false, text: inputText };
   tasks.push(taskObj);
   document.querySelector('.create-task-block__input').value = '';

   renderTasks();
});

function renderTasks() {
    const divs = document.querySelector('.tasks-list');
    divs.innerHTML = ''; 
for(const key in tasks){
  divs.innerHTML +=`<div class="task-item" data-task-id="${tasks[key].id}">
    <div class="task-item__main-container">
        <div class="task-item__main-content">
            <form class="checkbox-form">
                <input class="checkbox-form__checkbox" type="checkbox" id="task-${tasks[key].id}">
                <label for="task-${tasks[key].id}"></label>
            </form>
            <span class="task-item__text">
             ${tasks[key].text}
            </span>
        </div>
        <button class="task-item__delete-button default-button delete-button">
            Удалить
        </button>
        
        <div class="modal-overlay modal-overlay_hidden">
            <div class="delete-modal">
                <h3 class="delete-modal__question">
                    Вы действительно хотите удалить эту задачу?
                </h3>
                <div class="delete-modal__buttons">
                    <button class="delete-modal__button delete-modal__cancel-button">
                        Отмена
                    </button>
                    <button class="delete-modal__button delete-modal__confirm-button">
                        Удалить
                    </button>
                </div>
            </div>
        </div>

    </div>
</div>`;
}

}

function validateTask(inputText) {
    if (inputText === '') {
        return { isValid: false, message: 'Название задачи не должно быть пустым' };
    }
    const taskExists = tasks.some(item => item.text === inputText);
    if (taskExists) {
        return { isValid: false, message: 'Задача с таким именем уже существует' };
    }
    return { isValid: true, message: '' };
} 



//--------------
//меню старая реализация
/* const firstNavButton = document.querySelector('.main-navigation');
firstNavButton/addEventListener('click', (event)=>{
    //console.log(event.target);
    const target = event.target; // const { target } = event;
    target.classList.add('main-navigation__button-item_selected');
});
const allNavButtons = document.querySelectorAll('.main-navigation__button-item');
allNavButtons.forEach((button) => {
    button.addEventListener('click', (event)=>{
        allNavButtons.forEach((button) => {//сначала удаляем везде
            button.classList.remove('main-navigation__button-item_selected');
        });
        const { target } = event;
        target.classList.add('main-navigation__button-item_selected'); // потом добавляем

    });
}); */

//--------------
//keydown keyup
/* document.addEventListener('keydown', (event)=> {
    //console.log(event);
    const { key } = event;
  //  console.log('keydown', key);
    const taskItemToDelete = document.querySelector(`[data-task-id="${key}"]`);
    if(taskItemToDelete){//сущ ли данная задача
        const deleteConfirmed = confirm('Вы действ хотите удалить задачу');
        if(deleteConfirmed){
            taskItemToDelete.remove();
        }
    }
});

document.addEventListener('keyup', (event)=>{
   // console.log(event);
    const { key } = event;
  //  console.log('keyup', key);
    const taskItemToDelete = document.querySelector(`[data-task-id="${key}"]`);
    if(taskItemToDelete){//сущ ли данная задача
            taskItemToDelete.remove();
    }
    
}); */
//--------------
//mouseover  mouseout
/* const createTooltip = (text) => {
    const tooltip = document.createElement('span');
    tooltip.textContent = text;
    tooltip.className = 'tooltip';
    return tooltip;
}
document.addEventListener('mouseover', (event) => {
    const { target } = event;
    //console.log(target);
    const isOverDeleteButton = target.className.includes('task-item__delete-button');//класс куда навели
    if(isOverDeleteButton){//если мышка над кнопкой
        console.log('success');
        const taskItemHTML = target.closest('.task-item');
        const taskId = taskItemHTML?.dataset.taskId;
        //console.log(taskId);
        if(taskId){
            const tooltipHTML = createTooltip(`Удалить задачу под номером ${taskId}?`);
            target.append(tooltipHTML);
        }
    }

});

document.addEventListener('mouseout', (event) => {
    const { target } = event;
    //console.log(target);
    const isOutFromDeleteButton = target.className.includes('task-item__delete-button');//класс куда навели
    if(isOutFromDeleteButton){//если мышка над кнопкой
       const tooltip = document.querySelector('.tooltip');
       if(tooltip){
        tooltip.remove();
       }
    }

}); */

document.addEventListener('mousemove', (event) => {
  //  console.log(event);
});
//--------------
//document.addEventListener('', (event)=>{ console.log(event); });


//contextmenu вызыв по нажатию на правую кнопку мыши
document.addEventListener('contextmenu', (event)=>{ 
  //  console.log(event);
  //  event.preventDefault(); 
});

//input срабатывает тогда когда ввели символ в наш input
const checkTaskNameInputOnValidation = (value) => {
    if(!value || value.includes('@')) //не сущ
    {
        return false; //валидация не прошла
    }
    return true; //валидация прошла
}

//change  срабатывает тогда когда изменили значение и убрали фокус с элемента
const createTaskBlock = document.querySelector('.create-task-block');
const taskNameInput = document.querySelector('.create-task-block__input'); 


taskNameInput.addEventListener('change', (event)=>{ 
    //console.log(event);
    const { target } = event;
    const { value } = target; 
    const isValid = checkTaskNameInputOnValidation(value);
    const messageBlockFromDOM = document.querySelector('.error-message-block2');
   // console.log(value);
    if(!isValid){
        const newMessageBlock = document.createElement('span');
        newMessageBlock.className = 'error-message-block2';
        newMessageBlock.textContent = 'Ошибка текст не должен быть пустой и содержать символ @';
        createTaskBlock.append(newMessageBlock);
    }else if(isValid && messageBlockFromDOM){
        messageBlockFromDOM.remove();
    }
    

});

//---------------------------------------------

//Обработчики событийю всплытие и погружение. прекращение всплытия
//всплытие - идет сниву  вверх
//если true то сверху вниз
//
const allElements = document.querySelectorAll('*');

/* allElements.forEach((elem)=>{
    elem.addEventListener('click', ()=>{
        alert(`Событие всплытие снизу вверх: ${elem.tagName}`); //capture phase  
        //от элемента до body html document window
    });
}); */


/* allElements.forEach((elem)=>{
    elem.addEventListener('click', ()=>{
        alert(`Событие погружение сверху вниз: ${elem.tagName}`); //bubbling phase
    }, true);//если true !!!!
    //погруж идет от window до элемента
}); */


/* allElements.forEach((elem)=>{
    elem.addEventListener('click', (event)=>{
        event.stopPropagation(); //остановка распростран события
        alert(`Событие Всплытие: ${elem.tagName}`);
    });
}); */





//Обрботчики событий 
// делегирование событий
//выбрать общего родителя
const allNavButtons2 = document.querySelectorAll('.main-navigation__button-item');
const mainNavigation = document.querySelector('.main-navigation');

mainNavigation.addEventListener('click', (event)=> {
    //console.log('target', event.target);
    const isNavButton = event.target.closest('.main-navigation__button-item');
    //console.log(isNavButton);
  //  console.log('Клик на контейнер');
    if(isNavButton){
        allNavButtons2.forEach((navbutton) => {
            navbutton.classList.remove('main-navigation__button-item_selected');        
        });
        event.target.classList.add('main-navigation__button-item_selected');
    }
 });

 const firstNavButton = document.querySelector('.main-navigation__button-item');
 firstNavButton.addEventListener('click', (event) => {
  //  console.log('Первая кнопка', event.target);
 });

/*  document.body.addEventListener('click', (event) => {
    console.log('клик на body', event.target);
 }); */


 //- --------------------------------------------------------

 
 

 let currentTaskId = null;

 document.addEventListener('click', (event) => {
     const { target } = event;
 
     if (target.classList.contains('task-item__delete-button')) {
         const mod = document.querySelector('.modal-overlay');
         currentTaskId = target.closest('.task-item').dataset.taskId; // Get the task ID
         mod.classList.remove('modal-overlay_hidden');
     }
 
     if (target.classList.contains('delete-modal__confirm-button')) {
         const mod = document.querySelector('.modal-overlay');
         const taskItemToDelete = document.querySelector(`[data-task-id="${currentTaskId}"]`);
         if (taskItemToDelete) { 
             taskItemToDelete.remove();
             tasks = tasks.filter(task => task.id !== currentTaskId); // Update tasks array
             mod.classList.add('modal-overlay_hidden');
         }
     }
 
     if (target.classList.contains('delete-modal__cancel-button')) {
         const mod = document.querySelector('.modal-overlay');
         mod.classList.add('modal-overlay_hidden');
     }
 });

 /*const tasks = [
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

const idToRemove = '1138465078062'; // id объекта, который нужно удалить

const updatedTasks = tasks.filter(task => task.id !== idToRemove);*/