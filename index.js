let input = document.querySelector("input")
function addval(elementval){
    input.value += elementval

}
function clearval(){
    input.value = ""

}
function clearval1(){
    input.value = input.value.slice(0,input.value.length-1)
}
function evaluteval(){
    input.value = eval(input.value)
}