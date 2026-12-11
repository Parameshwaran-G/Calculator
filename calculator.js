const display = document.querySelector(".display")

document.getElementById("1").addEventListener("click",()=>{
	display.value += document.getElementById("1").textContent
})

document.getElementById("2").addEventListener("click",()=>{
	display.value += document.getElementById("2").textContent
})

document.getElementById("3").addEventListener("click",()=>{
	display.value += document.getElementById("3").textContent
})

document.getElementById("4").addEventListener("click",()=>{
	display.value += document.getElementById("4").textContent
})

document.getElementById("5").addEventListener("click",()=>{
	display.value += document.getElementById("5").textContent
})

document.getElementById("6").addEventListener("click",()=>{
	display.value += document.getElementById("6").textContent
})

document.getElementById("7").addEventListener("click",()=>{
	display.value += document.getElementById("7").textContent
})

document.getElementById("8").addEventListener("click",()=>{
	display.value += document.getElementById("8").textContent
})

document.getElementById("9").addEventListener("click",()=>{
	display.value += document.getElementById("9").textContent
})

document.getElementById("0").addEventListener("click",()=>{
	display.value += document.getElementById("0").textContent
})

document.getElementById("+").addEventListener("click",()=>{
	display.value += document.getElementById("+").textContent
})

document.getElementById("-").addEventListener("click",()=>{
	display.value += document.getElementById("-").textContent
})

document.getElementById("*").addEventListener("click",()=>{
	display.value += document.getElementById("*").textContent
})

document.getElementById("/").addEventListener("click",()=>{
	display.value += document.getElementById("/").textContent
})

document.getElementById("C").addEventListener("click",()=>{
	display.value = ""
})

document.getElementById("D").addEventListener("click",()=>{
	let expression = display.value
	display.value = ""
	display.value += expression.slice(0,expression.length-1)
})

document.getElementById("=").addEventListener("click",()=>{
	let result = eval(display.value)
	display.value = ""
	display.value = result
})

document.getElementById("%").addEventListener("click",()=>{
	let result = eval(display.value+"/100")
	display.value = ""
	display.value = result
})

display.addEventListener("onkeypress",(event)=>{
    display.value += event.target.textContent
})
