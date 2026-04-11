import "./index.css";
import Carts from "./components/Carts";

const App = () => {
const info = [
  {
    img :"https://plus.unsplash.com/premium_photo-1673002094103-b2657755f800?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8U2VhJTIwSW1hZ2V8ZW58MHx8MHx8fDA%3D",
    head: "Sea Image",
    para: "Beautiful sea view description"
  },
  {
    img :"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TW91bnRhaW4lMjBWaWV3fGVufDB8fDB8fHww",
    head: "Mountain View",
    para: "A peaceful mountain landscape with fresh air"
  },
  {git init
    img :"https://plus.unsplash.com/premium_photo-1661908853318-893732a14e42?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Q2l0eSUyMExpZ2h0c3xlbnwwfHwwfHx8MA%3D%3D",
    head: "City Lights",
    para: "Night view of a city full of lights and life"
  },
  {
    img :"https://images.unsplash.com/photo-1507139722691-cc2c94e3a2b2?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Rm9yZXN0JTIwUGF0aHxlbnwwfHwwfHx8MA%3D%3D",
    head: "Forest Path",
    para: "A calm path through dense green forest"
  },
  {
    img :"https://plus.unsplash.com/premium_photo-1661963573455-ba0446e2cab9?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fERlc2VydCUyMER1bmVzfGVufDB8fDB8fHww",
    head: "Desert Dunes",
    para: "Golden sand dunes under a clear sky"
  },
  {
    img :"https://images.unsplash.com/photo-1596716005561-2f9e129bf613?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fFNub3d5JTIwUGVha3N8ZW58MHx8MHx8fDA%3D",
    head: "Snowy Peaks",
    para: "Mountains covered in white snow"
  },
  {
    img :"https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8T2NlYW4lMjBTdW5zZXR8ZW58MHx8MHx8fDA%3D",
    head: "Ocean Sunset",
    para: "Sunset view over the vast ocean"
  },
  {
    img :"https://plus.unsplash.com/premium_photo-1667066302681-2893297c9b6e?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8VmlsbGFnZSUyMExpZmV8ZW58MHx8MHx8fDA%3D",
    head: "Village Life",
    para: "Simple and peaceful rural lifestyle"
  }
];

  return (
    <div className="App-cont">
      <Carts info={info} />
    </div>
  )
}

export default App;