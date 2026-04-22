
  
    let input=document.getElementById("input");
    let list=document.getElementById("list");
    let addbtn=document.getElementById("addbtn");

     addbtn.onclick=function(){


        let text=input.value;

        if(text==="") return;

        let li=document.createElement("li");

        li.textContent=text;
        li.onclick=function(){
            li.classList.toggle("done");
        };


        li.ondblclick=function(){         
               list.removeChild(li);
        };

        list.appendChild(li);
        input.value="";
     };
