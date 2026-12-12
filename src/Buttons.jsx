import { logos } from "./data.js";

function Buttons() {
  return (
    <div className="w-96 mx-auto text-center mt-6 mb-10">
      <span className="bg-green-100 text-green-700 text-xs p-2 rounded-full">
        Հաստատված օգտատեր
      </span>

      <p className="text-sm font-bold mt-4 mb-3">Առանձնացրեք imID նշանով</p>

      <button className="w-full bg-black text-white font-bold p-3 rounded">
        Մուտք imID-ով
      </button>

      <p className="text-sm text-gray-500 my-4">կամ</p>

      <div className="flex justify-center gap-4">
        <img src={logos[0]} className="w-10 h-10" alt="Logo 1" />
        <img src={logos[1]} className="w-10 h-10" alt="Logo 2" />
        <img src={logos[2]} className="w-10 h-10" alt="Logo 3" />
        <img src={logos[3]} className="w-10 h-10" alt="Logo 4" />
        <img src={logos[4]} className="w-10 h-10" alt="Logo 5" />
      </div>

      <p className="text-sm font-bold mt-6 mb-3">Դեռ գրանցված չե՞ք</p>

      <button className="w-full bg-blue-50 text-blue-600 font-bold p-3 rounded">
        Գրանցում
      </button>
    </div>
  );
}

export default Buttons;
