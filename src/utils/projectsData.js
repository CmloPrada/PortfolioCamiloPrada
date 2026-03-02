import weather from '../assets/screenshots/weather.png'
import TailwindIcon from '../assets/logos/tailwind.png'
import ReactIcon from '../assets/logos/react.png'
import APIIcon from '../assets/logos/api.png'


export const projectsData = [
    { 
        id : 1,
        project_image : weather ,
        link : "https://api-group-pj.vercel.app/weather",
        title : "Weather APP: ",
        description : `This project retrieves data from a public weather API and show it into a creative container.`,
        stack : [
            { title : "React Icon", icon : ReactIcon},
            { title : "Tailwind Icon", icon : TailwindIcon},
            { title : "API Icon", icon : APIIcon},
        ]
    },
]