//import ImageSlider from "./ImageSlider";
import GitHub from "../../imports/GitHub.png";
import React from "react";

interface Props {
  picture: any;
  GithubLink?: string;
  title: string;
  description: React.ReactElement<HTMLParagraphElement>;
}

const ProjectCard = ({
  picture,
  title,
  description,
  GithubLink = "https://github.com/LieutLet",
}: Props) => {
  return (
    <div className="flex flex-col items-center bg-[#555] my-[1rem] rounded-lg drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] hover:scale-101 duration-100 ease-in-out">
      {/* <ImageSlider images={picture} /> */}
      <img src={picture.url} alt={picture.alt} className="rounded-t-lg" />
      <div className="flex flex-col items-center lg:mx-30 lg:my-10 lg:gap-5 gap-3 mx-4 my-2">
        <h1 className=" text-center lg:text-5xl text-xl font-bold grow self-center">
          {title}
        </h1>
        <div className=" text-center lg:text-xl grow self-center">
          {description}
        </div>
      </div>
      <a href={GithubLink} target="_blank" rel="noopener noreferrer">
        <img
          src={GitHub}
          alt="GitHub"
          className="w-[5rem] h-[5rem] mb-[1rem] drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] object-contain cursor-pointer hover:scale-110 duration-100 ease-in-out"
        />
      </a>
    </div>
  );
};

export default ProjectCard;
