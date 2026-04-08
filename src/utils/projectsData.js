//Screenshots
import weather from "../assets/screenshots/weather.png";
import scrapper from "../assets/screenshots/scrapper.png";
import cleanroom from "../assets/screenshots/cleanroom.png";
//Tecnologies icons
import TailwindIcon from "../assets/logos/tailwind.png";
import ReactIcon from "../assets/logos/react.png";
import APIIcon from "../assets/logos/api.png";
import PHPLogo from "../assets/logos/php.png";
import Bootstrap from "../assets/logos/bootstrap.png";
import Mysql from "../assets/logos/mysql.png";
import Python from "../assets/logos/pythonLogo.png";
import Selenium from "../assets/logos/selenium.png";
import Pandas from "../assets/logos/pandasLogo.png";

export const projectsData = [
  {
    id: 1,
    project_image: weather,
    link: "https://api-group-pj.vercel.app/weather",
    title: "Weather APP: ",
    description: `This project retrieves data from a public weather API and show it into a creative container.`,
    stack: [
      { title: "React Icon", icon: ReactIcon },
      { title: "Tailwind Icon", icon: TailwindIcon },
      { title: "API Icon", icon: APIIcon },
    ],
  },
  {
    id: 2,
    project_image: cleanroom,
    link: "https://github.com/CmloPrada/CleanRoom",
    title: 'Medical center "Cleanroom" : ',
    description: `This project retrieves data from a public weather API and show it into a creative container.`,
    stack: [
      { title: "PhpIcon", icon: PHPLogo },
      { title: "Bootstrap", icon: Bootstrap },
      { title: "MySQL", icon: Mysql },
    ],
  },
    {
    id: 2,
    project_image: scrapper,
    link: "https://github.com/CmloPrada/Scrapping-Python",
    title: "Web Scrapper",
    description: `This project retrieves data from a public weather API and show it into a creative container.`,
    stack: [
      { title: "Python", icon: Python },
      { title: "Selenium", icon: Selenium },
      { title: "Pandas", icon: Pandas },
    ],
  },
];
