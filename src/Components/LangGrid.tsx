import Cplusplus from "../../imports/CplusplusNew.png";
import CSS from "../../imports/css-logo.png";
import Git from "../../imports/Git.png";
import Github from "../../imports/Github.png";
import HTML from "../../imports/HTML.png";
import Java from "../../imports/Java.png";
import JavaScript from "../../imports/javascript-dark.png";
import MySQL from "../../imports/MySQL.png";
import Python from "../../imports/Python.png";

const LangGrid = () => {
  return (
    <div className="self-center w-full max-w-[80vw] md:max-w-[60vw] lg:max-w-[38vw] grid grid-cols-3 gap-4 md:gap-6 lg:gap-8 xl:gap-10 2xl:gap-12 2xl:mx-[1rem] my-10">
      {[HTML, CSS, JavaScript, Cplusplus, Python, Java, MySQL, Git, Github].map(
        (img, index) => (
          <div key={index} className="inset-0 bg-[#555] rounded-[10px]">
            <div className="p-1 2xl:m-[1rem]">
              <img
                src={img}
                alt=""
                className="w-xl h-xl drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] object-cover"
              />
            </div>
          </div>
        ),
      )}
    </div>
  );
};

export default LangGrid;
