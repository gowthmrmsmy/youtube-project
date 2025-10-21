let userInput;

let showResult= () => 
{
   let initialInput = document.querySelector('.input').value;
  userInput = initialInput;

  if(isNaN(userInput))
  {

    alert(`Correct ah Enter Panirikinga`);
  }
  else{
    alert(`Letter Use Pannuga`);
  }

  console.log(userInput);

  

}

