let noteBook = JSON.parse(localStorage.getItem("noteBook")) || [];

let form = document.getElementById("contactsForm");
let addressName = document.getElementById("addressName");
let addressPhone = document.getElementById("addressPhone");
let addressMail = document.getElementById("addressMail");
let p = document.getElementById("par");
let list = document.getElementById("contactsList");
let re = document.getElementById("re");
let editIndex = null;
let editField = null;

function renderContacts() {
    list.innerHTML = "";
    noteBook.forEach((note, index)=> {
        let li = document.createElement("li");
        li.style.height = "100%";

        if(note.name){
            let spanName = document.createElement("span");
            spanName.innerHTML = `${note.name}`;

            let editBtnName = document.createElement("button");
            editBtnName.innerHTML = "✏️";
            editBtnName.addEventListener("click", ()=> {
                addressName.value = note.name;
                editIndex = index;
                editField = "name";
            });
            let delBtnName = document.createElement("button");
            delBtnName.innerHTML = "❌";
            delBtnName.addEventListener("click", ()=> {
                delete noteBook[index].name;
                localStorage.setItem("noteBook", JSON.stringify(noteBook));
                renderContacts();
            });
            spanName.prepend(editBtnName);
            spanName.prepend(delBtnName);
            li.appendChild(spanName);
        }

        if(note.phone){
            let spanPhone = document.createElement("span");
            spanPhone.innerHTML = `${note.phone}`;

            let editBtnPhone = document.createElement("button");
            editBtnPhone.innerHTML = "✏️";
            editBtnPhone.addEventListener("click", ()=> {
                addressPhone.value = note.phone;
                editIndex = index;
                editField = "phone";
            });
            let delBtnPhone = document.createElement("button");
            delBtnPhone.innerHTML = "❌";
            delBtnPhone.addEventListener("click", ()=> {
                delete noteBook[index].phone;
                localStorage.setItem("noteBook", JSON.stringify(noteBook));
                renderContacts();
            });
            spanPhone.prepend(editBtnPhone);
            spanPhone.prepend(delBtnPhone);
            li.appendChild(spanPhone);
        }

        if(note.mail){
            let spanMail = document.createElement("span");
            spanMail.innerHTML = `${note.mail}`;

            let editBtnMail = document.createElement("button");
            editBtnMail.innerHTML = "✏️";
            editBtnMail.addEventListener("click", ()=> {
                addressMail.value = note.mail;
                editIndex = index;
                editField = "mail";
            });
            let delBtnMail = document.createElement("button");
            delBtnMail.innerHTML = "❌";
            delBtnMail.addEventListener("click", ()=> {
                delete noteBook[index].mail;
                localStorage.setItem("noteBook", JSON.stringify(noteBook));
                renderContacts();
            });
            spanMail.prepend(editBtnMail);
            spanMail.prepend(delBtnMail);
            li.appendChild(spanMail);
        } 

        let lis = document.createElement("li");
        lis.style.border = "none";
        let sp = document.createElement("span");

        let editLi = document.createElement("button");
        editLi.innerHTML = "✏️";
        editLi.style.height = "80px";
        editLi.style.width = "100%";
        // editLi.style.paddingRight = "-10px";
        editLi.addEventListener("click", ()=> {
            addressName.value = note.name;
            addressPhone.value = note.phone;
            addressMail.value = note.mail;
            editIndex = index;
            editField = "Li";
        });

        let delLi = document.createElement("button");
        delLi.innerHTML = "❌";
        delLi.style.height = "80px";
        delLi.style.width = "100%";
        // delLi.style.paddingLeft = "-10px";
        delLi.addEventListener("click", ()=> {
            noteBook.splice(index, 1);
            localStorage.setItem("noteBook", JSON.stringify(noteBook));
            renderContacts();
        });

        sp.appendChild(editLi);
        sp.appendChild(delLi);

        lis.prepend(sp);

        list.appendChild(lis);
        list.appendChild(li);
    });
}

    
form.addEventListener("submit", (e)=>{
    e.preventDefault();
    let name = addressName.value.trim();
    let phone = addressPhone.value.trim();
    let mail = addressMail.value.trim();

    let regex1 = /^[0-9]+$/; //as number include 0-9
    let regex2 = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|net|org|ir|edu)$/;  //format of email

    if(editIndex !== null){
        if(editField === "Li"){
            noteBook[editIndex] = {name, phone, mail};
        }
        if(editField === "name"){
            if(!name){
                p.innerHTML = "please fill the field correctly - لطفا مقادیر را درست وراد نمایید";
                p.style.color = "red";
                setTimeout(()=>{
                    p.remove();
                }, 3000);
            }
            noteBook[editIndex].name = name;
        } else if(editField === "phone"){
            if(!regex1.test(phone)){
                p.innerHTML = "please fill the field correctly - لطفا مقادیر را درست وراد نمایید";
                p.style.color = "red";
                setTimeout(()=>{
                    p.remove();
                }, 3000);
            }
            noteBook[editIndex].phone = phone;
        } else if(editField === "mail"){
            if(!regex2.test(mail)){
                p.innerHTML = "please fill the field correctly - لطفا مقادیر را درست وراد نمایید";
                p.style.color = "red";
                setTimeout(()=>{
                    p.remove();
                }, 3000);
            } else {
                noteBook[editIndex].mail = mail;
            }
        }
        editIndex = null;
        editField = null;
    } else {
        if(!name || !regex1.test(phone) || !regex2.test(mail)){
            p.innerHTML = "please fill the field correctly - لطفا مقادیر را درست وراد نمایید";
            p.style.color = "red";
            setTimeout(()=>{
                p.remove();
            }, 3000);
            return;
        }
        noteBook.push({name, phone, mail});
    }

    renderContacts();
    localStorage.setItem("noteBook", JSON.stringify(noteBook));

    form.reset();
    addressName.focus();
});

re.addEventListener("click", ()=>{
    noteBook.splice(0);
    list.remove();
    localStorage.setItem("noteBook", JSON.stringify(noteBook));
})