import Navbar from "./Components/navbar.js";
import Heading from "./Components/heading.js";
import GalleryCard, { photo } from "./Components/profile.js";

function App() {
  return (
    <div>
      <Navbar />
      <Heading />

      <div className="gallery__card">
        {photo.map(function (item) {
          return (
            <GalleryCard
              key={item.title}
              pho={item.url}
              syn={item.title}
              desc={item.description}/>);})}
      </div>
    </div>
  );
}

export default App;