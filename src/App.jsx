import Header from "./Header";
import Footer from "./Footer";
import Nuynakanacum from "./Nuynakanacum";
import mainLogo from "./list.png";
import img from "./img.png";
import imgCards from "./imgCards.png";
import { logoImg } from "./data.js";
import TextFirstPage from "./add";
import Zambyux from "./Zambyux";
import { useCounterStore } from "./forZustand.js";
import { useEffect } from "react";
import { ForPrintCards } from "./forPrintCards.jsx";
import Texekanq from "./texekanq.jsx";

function App() {
  const fetchFavs = useCounterStore((state) => state.fetchFavs);

  useEffect(() => {
    fetchFavs();
  }, [fetchFavs]);

  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/nuynakanacum") {
    return <Nuynakanacum />;
  }

  if (path === "/add") {
    return <TextFirstPage />;
  }

  if (path === "/zambyux") {
    return <Zambyux />;
  }
  if (path === "/texekanq") {
    return <Texekanq />;
  }

  return (
    <>
      <Header />
      <div className="flex justify-around items-center">
        <img src={mainLogo} alt="List.am" />
        <div className="flex items-center gap-4">
          <a href="/zambyux" aria-label="Բացել զամբյուղը">
            <img
              className="w-15 h-15 ml-40"
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKUAAACUCAMAAADF0xngAAAAY1BMVEX///8aGhoAAAD19fUNDQ1kZGQSEhIoKCjs7OxSUlIYGBgEBARubm7IyMgWFhalpaWrq6shISF/f3/V1dW1tbWZmZlKSkpFRUXj4+NaWlrAwMAuLi6SkpKLi4s/Pz+fn583Nzf5f0slAAACT0lEQVR4nO3b23ajIBiGYf1Ba4iKikbNZjr3f5WDaFbTqG2cYYGd9T1HacjBuwhQswsCAAAAAAAAAAAAAID/EkuShPmO+Fomb2l/6NNKKt8pa1h9KImOnPMjUXko9jij7Hwhnod3OafLeXedrOI8/IzzameZyYnGeRT6+eZcjPNJp8R32CMdabpiojZKo5YoNn/vK7M3kYL4VXWMsU5dczLzSb3vtA9XE8nL28N9t9KsU7p6q3qiymFNxmH26d5zODzrebmXk7Mis1Wec5TZUFR5aZpRwzEpeD0bqIe9nvN9TGYzTCWl87ORpWak8dA0V+r1J+JsYSSL9WTGpfOiJcOE8XZxqB32OTnuWaRofY+YfTXbVj7UpmS+d74bc6swJUvLUi9MM1Y4LlqCyn+mssltrGTZAjlVTg92vo2iML8zFxVZ1/J8ToyVp3EsjNxGNiTuwqnyVyxmxrEiuI85/j8UPb18MJXhMl3ZTmPc7WT+oMqcjKnyQgumyt/6Zu6nMi/fpZRFOu3xQs4U1bTHaynfh0tlD5Xxm7n51XmpHs7Lt9hTpbmkfPFUZ6hcgUp7flzlsI8FdYsP64Z3OMZrdc+VQa+P7LUX3ZUeG9+E8V0ZZM36JZlqprXgvfIlqFyDSntQaQ8q7UGlPai0B5X2oNIeVNqDSntQaQ8q7UGlPai0B5X2oNIeVNozVibsdYmnShGmW+jH+/l8/LjFDj7Ff5HrSvqrSnJbeTbfnt/qSGenlYGMDttF0m3k+KuOrXb2JXsAAAAAAAAAAAAAgK3+AJpLKyuP6NwyAAAAAElFTkSuQmCC"
              alt="Bag Icon"
            />
          </a>
          <a
            href="/nuynakanacum"
            className="text-[#0586f0] border border-[#0586f0] font-bold p-2 rounded-full w-[100px] text-center hover:bg-[#c6e1f7]">
            Մուտք
          </a>
          <a
            href="/add"
            className="text-white bg-[#008dff] font-bold p-2 rounded-full hover:bg-[#53b1fc]">
            Տեղադրել հայտարարություն
          </a>
        </div>
      </div>

      <div className="flex justify-around items-center mt-6 mb-6 ml-30">
        <button className="text-[#008dff] bg-[#cfe9ff] font-bold p-5 rounded-xl ">
          Բաժիններ
        </button>
        <input
          type="text"
          placeholder="Որոնել"
          className="bg-[#f0f0f0] w-[796px] rounded-xl p-3 mb-3 mr-25 "
        />
      </div>

      <div className="flex justify-around items-center mt-6 mb-6 ml-30">
        <img className="w-300 h-40 mr-10" src={img} alt="List.am" />
      </div>

      <div className="flex justify-center items-start gap-8 mt-6 ml-50">
        <div className="flex flex-col gap-4">
          <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-lg font-bold mb-4">Բիզնես էջեր</p>
            <div className="flex gap-4">
              <img
                className="w-25 h-25 rounded-xl"
                src={logoImg[0]}
                alt="Logo"
              />
              <img
                className="w-25 h-25 rounded-xl"
                src={logoImg[1]}
                alt="Logo"
              />
              <img
                className="w-25 h-25 rounded-xl"
                src={logoImg[2]}
                alt="Logo"
              />
              <img
                className="w-25 h-25 rounded-xl"
                src={logoImg[3]}
                alt="Logo"
              />
              <img
                className="w-25 h-25 rounded-xl"
                src={logoImg[4]}
                alt="Logo"
              />
              <img
                className="w-25 h-25 rounded-xl"
                src={logoImg[5]}
                alt="Logo"
              />
              <img
                className="w-25 h-25 rounded-xl"
                src={logoImg[6]}
                alt="Logo"
              />
              <img
                className="w-25 h-25 rounded-xl"
                src={logoImg[7]}
                alt="Logo"
              />
            </div>
          </div>

          <div>
            <img src={imgCards} alt="List.am" />
          </div>
        </div>
        <div>
          <a href="/zambyux">
            <img
              className="w-85 mr-10 h-110 rounded-[20px] object-cover"
              src="https://upa.list.am/listcamp_29.jpg?v=1789392453"
              alt="Ad Banner"
            />
          </a>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4 mt-6 mb-6 ml-50">
        <h1 className="text-2xl font-bold mb-4 col-span-4">Առաջարկություններ ձեզ համար</h1>
        <ForPrintCards />
      </div>
      <Footer />
    </>
  );
}

export default App;
