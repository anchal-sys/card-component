
import profilepicture from "./assets/DSC01236.JPG";

function Card(){
    return(
        <div className="card">
            <img src={profilepicture} alt="profile picture" />
            <h2>card component</h2>
            <p> a card component created by me </p>
        </div>
    )
}
export default Card;