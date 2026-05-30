import one from "../assets/images/1.1.jpg";
import two from "../assets/images/two.jpg";
import three from "../assets/images/three.jpg";
import four from "../assets/images/four.jpg";
import five from "../assets/images/f5.webp";
import six from "../assets/images/taker.jpg";
import seven from "../assets/images/seven.jpg";
import eight from "../assets/images/d.jpg";
import nine from "../assets/images/nine.jpg";
import ten from "../assets/images/10-1.jpg";
import eleven from "../assets/images/11-1.jpg";
import twelve from "../assets/images/12-1.png";

function GalleryCard(props) {
  return (
    <div className="gallery">
      <img src={props.pho} alt={props.syn} />
      <h2>{props.syn}</h2>
      <p>{props.desc}</p>
    </div>
  );
}

const photo = [
  {
    url: one,
    title: "Roman Reigns",
    description: "Roman Reigns is a Title Reign 1316"
  },
  {
    url: two,
    title: "John Cena",
    description: "He is a 17-time world champion "
  },
  {
    url: three,
    title: "Randy Orton",
    description: "Randy Orton is a RKO Specialist and a Legend Killer" 
  },
  {
    url: four,
    title: "Goldberg",
    description: "Goldberg is undefeated in wwe & wcw 234-0 "
  },
  {
    url: five,
    title: "Brock Lesnar",
    description: "Brock Lesnar is a Beast Incarnate and a Conqueror"
  },
  {
    url: six,
    title: "Undertaker",
    description: "The Undertaker is a legendary wrestler "
  },
  {
    url: seven,
    title: "The Rock",
    description: "The Rock is a wrestler and a Hollywood superstar"
  },
  {
    url: eight,
    title: "Drew Mcintyre",
    description: "Drew Mcintyre is a Scottish professional wrestler"
  },
  {
    url: nine,
    title: "Stone Cold Steve Austin",
    description: "Stone Cold Steve Austin is a 6-time WWE Champion"
  },
  {
    url: ten,
    title: "Rhea Ripley",
    description: "Rhea Ripley is a Women's wrestler"
  },
  {
    url: eleven,
    title: "AJ Styles",
    description: "AJ Styles is a Phenomenal wrestler "
  },
  {
    url: twelve,
    title: "Rey Mysterio",
    description: "Rey Mysterio Moves like a 619 and is a high-flyer"
  }
];

export { photo };
export default GalleryCard;