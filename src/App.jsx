import HeroList from "./components/HeroList";

function App() {
  const heroes = [
    {
      id: 1,
      name: "Iron Man",
      power: "Genius Armor Suit",
      movie: "Avengers"
    },
    {
      id: 2,
      name: "Spider-Man",
      power: "Web Slinging",
      movie: "No Way Home"
    },
    {
      id: 3,
      name: "Captain America",
      power: "Super Soldier",
      movie: "The First Avenger"
    }
  ];

  return (
    <div className="app">
      <h1>Marvel Hero Cards</h1>
      <HeroList heroes={heroes} />
    </div>
  );
}

export default App;

//--------------------------V2----------------
// import { useState } from "react";
// import HeroList from "./components/HeroList";

// function App() {
//   const heroes = [
//     {
//       id: 1,
//       name: "Iron Man",
//       power: "Genius Armor Suit",
//       movie: "Avengers",
//       image:
//         "https://i.ibb.co/GdKx0h7/ironman.jpg"
//     },
//     {
//       id: 2,
//       name: "Spider-Man",
//       power: "Web Slinging",
//       movie: "No Way Home",
//       image:
//         "https://i.ibb.co/Y2J5n3F/spiderman.jpg"
//     },
//     {
//       id: 3,
//       name: "Captain America",
//       power: "Super Soldier",
//       movie: "The First Avenger",
//       image:
//         "https://i.ibb.co/fxvWQ3Q/captain.jpg"
//     }
//   ];

//   const [search, setSearch] = useState("");
//   const [dark, setDark] = useState(true);
//   const [favorites, setFavorites] = useState(0);

//   const filteredHeroes = heroes.filter((hero) =>
//     hero.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className={dark ? "app dark" : "app light"}>
//       <h1>Marvel Heroes Explorer</h1>

//       <button onClick={() => setDark(!dark)}>
//         {dark ? "Light Mode" : "Dark Mode"}
//       </button>

//       <p>Favorites: {favorites}</p>

//       <input
//         type="text"
//         placeholder="Search hero..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <HeroList
//         heroes={filteredHeroes}
//         setFavorites={setFavorites}
//       />
//     </div>
//   );
// }

// export default App;