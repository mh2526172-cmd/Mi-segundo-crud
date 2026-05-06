let nombre=document.getElementById("nombre")
let DPI=document.getElementById("DPI")
let correo=document.getElementById("correo")
let caja1=document.getElementById("caja1")
let button=document.getElementById("button")
let arreglo=[]
button.addEventListener("click",mostrar)

function mostrar(){
let n=nombre.value
let d=DPI.value
let c=correo.value

let persona={
    nombre:n,
    DPI:d,
    correo:c

}
arreglo.push(persona)
caja1.innerHTML=caja1.innerHTML+
`<div>
<p>${persona.nombre}</p>
<p>${persona.DPI}</p>
<p>${persona.correo}</p>
 </div>`

}