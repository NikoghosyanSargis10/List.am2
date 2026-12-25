import Header from "./Header";
import Footer from "./Footer";
import { texekanqColumns } from "./data";


    export default function Texekanq() {
  return (
    <>
\
      <Header />
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="text-sm text-gray-500 mb-6 flex gap-2">
          <a href="/" className="hover:underline">Գլխավոր</a>
          <span>/</span>
          <span>Տեղեկանք</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {texekanqColumns.map((col, colIndex) => (
            <div key={colIndex} className="flex flex-col gap-6">
              {col.map((section, secIndex) => (
                <div key={secIndex}>
                  <h2 className="font-bold text-gray-900 text-base mb-2.5">
                    {section.title}
                  </h2>
                  <ul className="flex flex-col gap-2">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <a
                          href="#"
                          className="text-sm text-gray-600 hover:text-[#008dff] leading-snug block"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
