import Header from './Header';
import NuynakanacmanInputner from './NuynakanacmanInputner';
import Buttons from './Buttons';
import Footer from './Footer';
import logoImg from './list.png';

function Nuynakanacum() {
  return (
    <>
      <Header />
      <img src={logoImg} className="w-35 h-20 ml-10 " alt="List.am" />
      <NuynakanacmanInputner />
      <Buttons />
      <Footer />
    </>
  );
}

export default Nuynakanacum;
