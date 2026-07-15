let valuecount = document.getElementById("counterValue");

function incrementValue(){
    let precious_value = valuecount.textContent;
    let updated_value = parseInt(precious_value)+1;
    valuecount.textContent = updated_value;
    if(updated_value > 0){
        valuecount.style.color = "green";
    }
    else if (updated_value < 0){
        valuecount.style.color = "red";
    }
    else if(updated_value == 0){
        valuecount.style.color = "black";
    }
    
}
function decrementValue(){
    let precious_value = valuecount.textContent;
    let updated_value = parseInt(precious_value)-1;
    valuecount.textContent = updated_value;
    if(updated_value < 0){
        valuecount.style.color = "red";
    }
    else if(updated_value > 0){
        valuecount.style.color = "green";
    }
    else if(updated_value == 0){
        valuecount.style.color = "black";
    }
}
function resetValue(){
    valuecount.textContent = 0
    valuecount.style.color = "black"

}