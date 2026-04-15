


function Button(){


  // let count  = 0;
  
  // const handleClick =(name) =>{
  //   if(count <3){
  //     count++;
  //     console.log(`${name} you clicked me ${count} times`);
  //   }
  

  // else{

  //   console.log(`${name} stop clicking me 👎`);

  // }

  const handleClick =(e) => e.target.textContent = "OUCH! ";

return (<button onDoubleClick={(e) => handleClick(e)}>press me 😁</button>);


  

}
  /*const handleClick2 =() => console.log(`${name} stop clicking me 👎`);*/


  /*return (<button onClick={handleClick}>click me 👆</button>);*/

  
    





export default Button;