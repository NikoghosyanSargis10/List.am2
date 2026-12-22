import Header from "./Header";
import NuynakanacmanInputner from "./NuynakanacmanInputner";
import Buttons from "./Buttons";
import Footer from "./Footer";
import logoImg from "./list.png";

function Zambyux() {
    return (
        <>
   <Header />
      <div className="flex pl-30">
      <img src={logoImg} alt="List.am" />
         </div>
         </>
    )
}

export default Zambyux;