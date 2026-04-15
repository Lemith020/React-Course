




function ProfilePicture(){


  const imageUrl = './src/assets/image.png';

  //const handleClick = () => console.log("OUCH");

  const handleClick =(e) => e.target.style.display="none";

  return (

    <img src="{imageUrl}" onClick={(e)=>handleClick(e)} ></img>



  );





}

export default ProfilePicture;