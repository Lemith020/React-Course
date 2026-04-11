import profilePic from   './assets/image.png';



function  Card(){
  return (
    <div className="card">
      <img className="card-image" src={profilePic} alt= "profile picture"></img>
      <h2 className="card-title">Lemith Code</h2>
      <p calssName="card-text">I make youtube vedios and play  games</p>
    </div>
  );
}

export default  Card;