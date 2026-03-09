//Front-end
import ReactLogo from '../assets/logos/react.png'
import TailwindCSS from '../assets/logos/tailwind.png'
import JSIcon from '../assets/logos/js.png'
import BSTIcon from '../assets/logos/bootstrap.png'

//Backend
import NodeLogo from '../assets/logos/node.png'
import Python from '../assets/logos/Python.png'
import DjangoLogo from "../assets/logos/django.png";
import FastAPILogo from '../assets/logos/FastAPI.png'

//Bases de datos
import PostgreSQL from '../assets/logos/postgresql.png'
import MariaDBLogo from '../assets/logos/mariadb.png'
import MongoDB from '../assets/logos/mongo.png'
import MySQL from '../assets/logos/mysql.png'

//Otros 
import GitIcon from '../assets/logos/git.png'
import Selenium from '../assets/logos/selenium.png'
import PostmanLogo from '../assets/logos/postman.png'
import Playwright from '../assets/logos/playwright.svg'
import n8nLogo from '../assets/logos/n8nLogo.png'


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
        title : "Others",
        stack : [
            { title : "Postman", icon : PostmanLogo},
            { title : "Selenium", icon : Selenium},
            { title : "PlayWright", icon : Playwright},
            { title : "Git", icon : GitIcon},
            { title : "n8n", icon : n8nLogo},
        ]
    },
]