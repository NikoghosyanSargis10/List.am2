import { useEffect } from "react";
import { useCounterStore } from "./forZustand";
import Header from "./Header";
import Footer from "./Footer";

function Zambyux() {
  const fav = useCounterStore((state) => state.fav);
  const fetchFavs = useCounterStore((state) => state.fetchFavs);
  const toggleFav = useCounterStore((state) => state.toggleFav);

  useEffect(() => {
    fetchFavs();
  }, []);

  return (
    <>
      <Header />
      <div className="p-8 min-h-screen">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Նախընտրածներ (Զամբյուղ)</h1>
          <a
            href="/"
            className="text-white bg-[#008dff] font-bold px-4 py-2 rounded-full"
          >
            Վերադառնալ գլխավոր էջ
          </a>
        </div>

        {fav.length === 0 ? (
          <p className="text-gray-500 text-lg">Դուք դեռ չունեք նախընտրած հայտարարություններ։</p>
        ) : (
          <div className="grid grid-cols-4 gap-4">
            {fav.map((item) => (
              <div key={item.id} className="bg-white rounded-lg p-4 shadow-sm relative">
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
                      src={item.like2}
                      alt="remove"
                      className="w-6 h-6"
                    />
                  </button>
                </div>
                <p className="text-gray-800 font-bold mt-2">{item.cost}</p>
                <h2 className="text-md font-semibold mt-1">{item.text}</h2>
                <p className="text-gray-600 text-sm mt-1">{item.commet}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}

export default Zambyux;
