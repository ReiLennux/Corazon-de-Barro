import alebrije from "../../assets/imgs/alebrije.png";
import bomboneraMandala from "../../assets/imgs/Bombonera-Mandala.png";
import catrina from "../../assets/imgs/catrina.png";
import catrina2 from "../../assets/imgs/catrina2.png";
import corazonbarro from "../../assets/imgs/corazonbarro.png";
import lele from "../../assets/imgs/lele.png";
import jaguar from "../../assets/imgs/jaguar.png";
import PackOllas from "../../assets/imgs/Pack-de-ollas.png";
import pantera from "../../assets/imgs/catrina.png";


const RandomGettingImage = () => {
  const images = [alebrije, bomboneraMandala, catrina, catrina2, corazonbarro, lele, jaguar,PackOllas,pantera];

  const randomImg = images[Math.floor(Math.random() * images.length)];

  return (
    <>
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-500 rounded-full filter blur-3xl opacity-30 translate-x-1/2 translate-y-1/2"></div>
      
      <img
        src={randomImg}
        alt="Imagen aleatoria"
        className="absolute w-full h-full object-contain scale-150 opacity-40"
      />
    </>
  );
};


export default RandomGettingImage;
