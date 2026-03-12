const input=document.getElementById("input")
const list=document.getElementById("list")

input.addEventListener("keypress",function(e){
    if(e.key==="Enter" && input.value.trim()!==""){
    createTask(input.value)
    input.value=""
    }
})

function createTask(text){
    const li=document.createElement("li")
    const check=document.createElement("input")
    check.type="checkbox"
    const span=document.createElement("span")
    span.textContent=text
    const del=document.createElement("button")
    del.textContent="✖"

    li.append(check)
    li.append(span)
    li.append(del)
    list.append(li)

    check.addEventListener("change",()=>{
        li.classList.toggle("completed")
    })

    del.onclick=()=>{
        li.remove()
    }

    span.addEventListener("dblclick",()=>{
        const edit=document.createElement("input")
        edit.value=span.textContent
        edit.className="edit"

        li.replaceChild(edit,span)
        edit.focus()

        edit.addEventListener("keydown",(e)=>{
            if(e.key==="Enter"){
            span.textContent=edit.value
            li.replaceChild(span,edit)
        }

    if(e.key==="Escape"){
        li.replaceChild(span,edit)
    }
})
})
}