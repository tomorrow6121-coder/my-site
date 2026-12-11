import { useState } from "react";
import Modal from "./ModalTriggers";

const locations = [
  {
    id: 1,
    name: "間倉湾",
    thumbnail: "/assets/img/titlelogo/cafe.jpg",
    image: "/assets/img/titlelogo/cafe_detail.jpg",
    alt: "カフェ",
  },
  {
    id: 2,
    name: "蛇籠神社",
    thumbnail: "/assets/img/titlelogo/shrine.jpg",
    image: "/assets/img/titlelogo/shrine_detail.jpg",
    alt: "蛇籠神社",
  },
  {
    id: 3,
    name: "海浜マリンランド",
    thumbnail: "/assets/img/titlelogo/park.jpg",
    image: "/assets/img/titlelogo/park_detail.jpg",
    alt: "遊園地",
  },
  {
    id: 4,
    name: "大深海リアクター",
    thumbnail: "/assets/img/titlelogo/reactor.jpg",
    image: "/assets/img/titlelogo/reactor_detail.jpg",
    alt: "リアクター",
  },
];

export default function Locate() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedLocation = locations.find(
    (location) => location.id === selectedId
  );

  return (
    <>
    <div id='locate-wrapper'>
      <div id="locate-inner">
        {locations.map((location) => (
          <div className="locate-content" key={location.id}>
            <img
              className="open-modal open-btn"
              src={location.thumbnail}
              alt={location.alt}
              onClick={() => setSelectedId(location.id)}
            />
            <h1>{location.name}</h1>
          </div>
        ))}
      </div>
      <img id='inTheSea' src='/assets/img/titlelogo/inthesea.png'/>
      </div>

      {selectedLocation && (
        <Modal
          image={selectedLocation.image}
          onClose={() => setSelectedId(null)}
        />
      )}
    </>
  );
}