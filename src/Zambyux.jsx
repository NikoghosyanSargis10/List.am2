import HeaderForCart from "./WebSiteHeaderButForCart";
import logoImg from "./list.png";

function Zambyux() {
    return (
        <>
   <HeaderForCart />
            <div className="flex justify-around items-center">
              <img src={logoImg} alt="List.am" />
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
                  className="text-[#0586f0] border border-[#0586f0] font-bold p-2 rounded-full w-[100px] text-center hover:bg-[#c6e1f7]"
                >
                  Մուտք
                </a>
                <a
                  href="/add"
                  className="text-white bg-[#008dff] font-bold p-2 rounded-full hover:bg-[#53b1fc]"
                >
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
            <main className="flex flex-col items-center px-4 pt-10 pb-16 text-center">
              <img
                className="h-48 w-48 object-contain"
                src="https://www.list.am/img/redesign/icons/empty-screen/all-purchases.svg"
                alt="Դատարկ զամբյուղ"
              />
              <h1 className="mt-8 text-2xl font-bold">
                Ձեր զամբյուղը դատարկ է
              </h1>
              <p className="mt-3 text-lg">
                Գնումներ սկսելու համար ավելացրեք առնվազն մեկ ապրանք
              </p>
              <a
                href="/"
                className="mt-10 rounded-xl bg-[#1688f8] px-6 py-4 text-lg font-bold text-white hover:bg-[#0877e5]"
              >
                Կատարել գնումներ
              </a>
            </main>
      
         </>
    )
}

export default Zambyux;