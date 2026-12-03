import LettuceDogo from "../../imports/LettuceDogo.png";

const Nav = () => {
  return (
    <div className="flex flex-row sm:grid grid-rows-1 grid-col-2 py-6 mx-4 items-center text-xl md:text-2xl font-bold drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
      <div className="hidden sm:flex row-1 md:mr-8 items-center ">
        <a href="#home">
          <img
            src={LettuceDogo}
            className="cursor-pointer rounded-lg h-15 hover:scale-110 duration-200 ease-in-out"
          />
        </a>
        <a href="#home">
          <div className="px-[1rem] md:px-10 cursor-pointer hover:scale-110 duration-200 ease-in-out">
            ALEX
          </div>
        </a>
      </div>

      <div className="flex md:justify-end row-1 ml-8">
        <a href="#home">
          <div className="px-[1rem] md:px-10 hover:text-[#d33100] transition-colors cursor-pointer hover:scale-110 duration-200 ease-in-out">
            HOME
          </div>
        </a>
        <a href="#aboutme">
          <div className="px-[1rem] md:px-10 hover:text-[#d33100] transition-colors cursor-pointer hover:scale-110 duration-200 ease-in-out">
            ABOUT
          </div>
        </a>
        <a href="#portfolio">
          <div className="px-[1rem] md:px-10 hover:text-[#d33100] transition-colors cursor-pointer hover:scale-110 duration-200 ease-in-out">
            PORTFOLIO
          </div>
        </a>
      </div>
    </div>
  );
};

export default Nav;
