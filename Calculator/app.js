function clearAll(){
    var input = document.getElementById("inputfield");
  input.value = "";
}

function getvalue(buttonValue){
var input = document.getElementById("inputfield");

input.value += buttonValue;
// input.value = input.value  + buttonValue;
}

function equal(){
  var input = document.getElementById("inputfield");
  input.value = eval(input.value) 
}


function sq(){
     var input = document.getElementById("inputfield");
     input.value = input.value**2
      //  input.value = input.value*input.value 
}

function sqrt(){
    var input = document.getElementById("inputfield");
    input.value = input.value**(1/2) 
    // input.value = input.value**0.5
    // input.value =  Math.sqrt(input.value)   

}

function tignomerticfunctionsin(buttonValue){
 
  var input = document.getElementById("inputfield");
  var degree = +input.value
  var radian = input.value*(Math.PI/180)
  var  result = Math.sin(radian)
  input.value = result;
}

function tignomerticfunctioncos(buttonValue){
 
  var input = document.getElementById("inputfield");
  var degree = +input.value
  var radian = input.value*(Math.PI/180)
  var  result = Math.cos(radian)
  input.value = result;
}

function tignomerticfunctiontan(buttonValue){
 
  var input = document.getElementById("inputfield");
  var degree = +input.value
  var radian = input.value*(Math.PI/180)
  var  result = Math.tan(radian)
  input.value = result;
}










