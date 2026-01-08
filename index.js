let inp=document.querySelector("input");

function addValue(cE){
    inp.value+=cE;
}
function clearValue(){
    inp.value="";
}
function deleteValue(){
    inp.value=inp.value.slice(0,inp.value.length-1);
}
function evaluateValue(){
    inp.value=eval(inp.value);
}



