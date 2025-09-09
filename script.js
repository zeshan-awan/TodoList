
function addtask(){
    let inputtask= document.getElementById('inputtask')
    let tasklist= document.getElementById('todolist');
    let titleInput= document.getElementById('titleInput');
    let input= inputtask.value.trim();
    let title= titleInput.value.trim();

    if(input ===' ' || title==='') return;

    const li= document.createElement('li');
    const h3= document.createElement('h3');
    const p= document.createElement('p');
    const deleteBtn= document.createElement('button');
    h3.innerText= title;
    
    li.textContent= input;
    deleteBtn.textContent='Delete';
    deleteBtn.onclick= function (){
        li.remove()
    }

   li.appendChild(h3)
   li.appendChild(p)
   li.appendChild(deleteBtn)
   

    tasklist.appendChild(li)
    
    inputtask.value=''
    titleInput.value=''

}