import { forCarts } from "./data";
import { useCounterStore } from "./forZustand";



export function ForPrintCards() {
  const fav = useCounterStore((state) => state.fav);
  const toggleFav = useCounterStore((state) => state.toggleFav);

  return (
    <>
      {forCarts.map((item) => {
        const isLiked = fav.some((favItem) => favItem.id === item.id);

        return (
          <div key={item.id} className="bg-white rounded-lg p-4">
            <div className="relative">
              <img
                src={item.img}
                alt={item.text}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <button
                onClick={() => toggleFav(item)}
                className="absolute top-2 right-2 bg-white p-1.5 rounded-full shadow cursor-pointer"
              >
                <img
                  src={isLiked ? item.like2 : item.like}
                  alt="like"
                  className="w-6 h-6"
                />
              </button>
            </div>
            <p className="text-gray-800 font-bold mt-2">{item.cost}</p>
            <h2 className="text-md font-semibold mt-1">{item.text}</h2>
            <p className="text-gray-600 text-sm mt-1">{item.commet}</p>
          </div>
        );
      })}
    </>
  );
}

