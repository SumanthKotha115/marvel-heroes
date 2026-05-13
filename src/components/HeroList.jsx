import HeroCard from "./HeroCard";

function HeroList(props) {
  return (
    <div className="hero-list">
      {props.heroes.map((hero) => (
        <HeroCard
          key={hero.id}
          name={hero.name}
          power={hero.power}
          movie={hero.movie}
        />
      ))}
    </div>
  );
}

export default HeroList;

//--------------------------V2----------------
// import HeroCard from "./HeroCard";

// function HeroList(props) {
//   return (
//     <div className="hero-list">
//       {props.heroes.map((hero) => (
//         <HeroCard
//           key={hero.id}
//           hero={hero}
//           setFavorites={props.setFavorites}
//         />
//       ))}
//     </div>
//   );
// }

// export default HeroList;