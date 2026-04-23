import RandomGettingImage from "../../components/GettingImage";

const GettingMessage = ({ isRegister, handleRegisterClick }) => {
  const content = isRegister ? (
    <>
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold mb-4 px-4">
        ¡Nos agrada conocer nuevas personas!
      </h1>
      <p className="text-sm md:text-base lg:text-lg mb-6 leading-relaxed px-4">
        Por favor cuéntanos más sobre ti para crear un perfil
      </p>
      <p className="text-xs md:text-sm lg:text-md mb-8 px-4">
        ¿Ya tienes cuenta? ¡Inicia Sesión!
      </p>
      <button
        onClick={handleRegisterClick}
        className="px-6 md:px-8 py-2 md:py-3 bg-white text-gray-900 font-bold rounded-full border-2 border-white hover:bg-gray-50 transition duration-300 transform hover:scale-105"
      >
        Iniciar Sesión
      </button>
    </>
  ) : (
    <>
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold mb-4 px-4">
        ¡Bienvenido/a de Vuelta!
      </h1>
      <p className="text-sm md:text-base lg:text-lg mb-6 leading-relaxed px-4">
        Es un placer tenerte aquí. Inicia sesión para continuar tu aventura.
      </p>
      <p className="text-xs md:text-sm lg:text-md mb-8 px-4">
        ¿Aún no eres parte de la comunidad? ¡Regístrate!
      </p>
      <button
        onClick={handleRegisterClick}
        className="px-6 md:px-8 py-2 md:py-3 bg-white text-gray-900 font-bold rounded-full border-2 border-white hover:bg-gray-50 transition duration-300 transform hover:scale-105"
      >
        Crear Cuenta
      </button>
    </>
  );

  return (
    <div className="relative p-4 md:p-6 flex flex-col justify-center items-center min-h-full w-full overflow-hidden"> 
      <div className="z-10 relative"> 
        {content}
      </div>
      <RandomGettingImage />
    </div>
  );
};

export default GettingMessage;