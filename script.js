function todo(){
    let takeinp = document.querySelector(".inp").value;
    console.log(takeinp);

    if(takeinp ==""){
        alert("enter a item");
    }else{
        let ele=document.createElement("div");
        ele.innerHTML = `<span>${takeinp}</span> <span class="edit-show"><input text="text" class="new-inp"/><i onclick="edit_todo(event)" class="fa-solid fa-user-pen"></i> </span> <button class="edt-Btn-show" onclick="edt_Btn(event)">edit</button> <i onclick="dlt_todo(event)" class="fa-solid fa-trash-can"></i>`;
        ele.classList.add("div-bottom-item");
        document.querySelector(".bottom").appendChild(ele);
        document.querySelector(".inp").value="";
    }
}
function dlt_todo(e){
    e.target.parentElement.remove();
}
function edit_todo(e){
    let edit_inp = e.target.previousElementSibling.value;
    console.log(edit_inp);
    if(edit_inp==""){
        alert("enter somthing to edit");
    }
    else{
        e.target.parentElement.previousElementSibling.innerText = edit_inp;
        e.target.parentElement.classList.toggle("edit-hide");
        e.target.previousElementSibling.value="";
        // e.target.parentElement.style.display = "none";
    }
}

function edt_Btn(e){
    e.target.previousElementSibling.classList.toggle("edt-Btn-hide");
    e.target.previousElementSibling.classList.toggle("edit-show");
    // document.querySelector(".edt-Btn-hide").classList.toggle(".edit-show");
}