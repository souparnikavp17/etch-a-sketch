
function createGrid(n)
{
    if(!(n>0 && n<=100)){
        return asknumber()
    }
    let container= document.querySelector(".container")
    container.replaceChildren()
    for(let i=0; i<n*n; i++){
        let box=document.createElement("div")
        box.classList.add("box")
    
        box.style.height= 750/n +"px"
        box.style.width= 750/n + "px"
        box.dataset.opacity=0
        box.addEventListener("mouseover",()=>{

            opacity= Number(box.dataset.opacity)
            if(opacity===0){
                const r=  Math.floor(Math.random()*256)
                const g = Math.floor(Math.random()*256);
                const b = Math.floor(Math.random()*256);
                box.dataset.color=`${r},${g},${b}`
                
            }

            opacity= Math.min(opacity+0.1,1)
            box.dataset.opacity=opacity
            box.style.backgroundColor= `rgba(${box.dataset.color}, ${opacity}) `
        
            })
        container.appendChild(box)

}


}

createGrid(16)

function asknumber()
{
    let n=prompt("Enter the number of squares per side(max-100):")
    createGrid(n)
}

box= document.querySelector("#btn").addEventListener("click",()=>asknumber())


