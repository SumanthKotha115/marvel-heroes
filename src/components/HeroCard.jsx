import { useState } from "react";

function HeroCard(props) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="card">
      <h2>{props.name}</h2>
      <p>Power: {props.power}</p>
      <p>Movie: {props.movie}</p>

      <button onClick={() => setLiked(!liked)}>
        {liked ? "Liked ❤️" : "Like 🤍"}
      </button>
    </div>
  );
}

export default HeroCard;

//--------------------------V2----------------
// import { useState } from "react";

// function HeroCard(props) {
//   const [liked, setLiked] = useState(false);

//   function handleLike() {
//     if (!liked) {
//       props.setFavorites((prev) => prev + 1);
//     } else {
//       props.setFavorites((prev) => prev - 1);
//     }

//     setLiked(!liked);
//   }

//   return (
//     <div className="card">
//       <img src={props.hero.image} alt={props.hero.name} />

//       <h2>{props.hero.name}</h2>
//       <p>{props.hero.power}</p>
//       <p>{props.hero.movie}</p>

//       <button onClick={handleLike}>
//         {liked ? "Liked ❤️" : "Like 🤍"}
//       </button>
//     </div>
//   );
// }

// export default HeroCard;