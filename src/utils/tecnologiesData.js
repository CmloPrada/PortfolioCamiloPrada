//Front-end
import ReactLogo from '../assets/logos/react.png'
import TailwindCSS from '../assets/logos/tailwind.png'
import JSIcon from '../assets/logos/js.png'
import BSTIcon from '../assets/logos/bootstrap.png'

//Backend
import NodeLogo from '../assets/logos/node.png'
import Python from '../assets/logos/pythonLogo.png'
import DjangoLogo from "../assets/logos/django.png";
import FastAPILogo from '../assets/logos/FastAPI.png'
import PHPLogo from '../assets/logos/php.png'

//Bases de datos
import PostgreSQL from '../assets/logos/postgresql.png'
import MariaDBLogo from '../assets/logos/mariadb.png'
import MongoDB from '../assets/logos/mongo.png'
import MySQL from '../assets/logos/mysql.png'

// Testing & Tools 
import GitIcon from '../assets/logos/git.png'
import Selenium from '../assets/logos/selenium.png'
import PostmanLogo from '../assets/logos/postman.png'
import Playwright from '../assets/logos/playwright.svg'
import n8nLogo from '../assets/logos/n8nLogo.png'
import VercelLogo from '../assets/logos/vercel.png'
//Cloud & DevOps
import AWS from '../assets/logos/awsLogo.png'
import Azure from '../assets/logos/azureLogo.png'
import Linux from '../assets/logos/linuxLogo.png'
import Docker from '../assets/logos/dockerLogo.png'
import GitlabCI from '../assets/logos/gitlabCILogo.png'


export const tecnologiesData = [
    {
        id : 1,
        title : "Frontend",
        stack : [
            { title : "React", icon : ReactLogo},
            { title : "TailwindCSS", icon : TailwindCSS},
            { title : "JavaScript", icon : JSIcon},
            { title : "Bootstrap", icon : BSTIcon},
        ]
    },
    {
        id : 2,
        title : "Backend",
        stack : [
            { title : "NodeJS", icon : NodeLogo},
            { title : "FastAPI", icon : FastAPILogo},         
            { title : "Python", icon : Python},
            { title : "django", icon : DjangoLogo},
            { title : "PHP", icon : PHPLogo}
        ]
    },
    {
        id : 3,
        title : "Databases",
        stack : [
            { title : "PostgreSQL", icon : PostgreSQL},
            { title : "Mongo DB", icon : MongoDB},
            { title : "Maria DB", icon : MariaDBLogo},            
            { title : "MySQL", icon : MySQL},
        ]
    },
    {
        id : 4,
        title : "Tools & Testing",
        stack : [
            { title : "Postman", icon : PostmanLogo},
            { title : "Selenium", icon : Selenium},
            { title : "PlayWright", icon : Playwright},
            { title : "Git", icon : GitIcon},
            { title : "n8n", icon : n8nLogo},
            { title : "Vercel", icon : VercelLogo},
        ]
    },
        {
        id : 5,
        title : "Cloud & DevOps",
        stack : [
            { title : "AWS", icon : AWS},
            { title : "Azure", icon : Azure},
            { title : "Linux", icon : Linux},
            { title : "Docker", icon : Docker},
            { title : "Gitlab CI", icon : GitlabCI},
        ]
    },
]