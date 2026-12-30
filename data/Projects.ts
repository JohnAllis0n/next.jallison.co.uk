import { StaticImageData } from 'next/image';
import csg from '../public/images/csg.webp'
import notesApp from '../public/images/notes-app.webp'
import nppSqf from '../public/images/npp-sqf.webp'
import knockout from '../public/images/knockout.webp'
import reforger from '../public/images/reforger.webp'
import portfolio from '../public/images/portfolio.webp'
import dayz from '../public/images/dayz.webp'
import baro from '../public/images/baro.webp'
import whenbaro from '../public/images/whenbaro.webp'
import wgia from '../public/images/wgia.webp'
import randomiser from '../public/images/randomiser.webp'

export interface Project
{
  name: string;
  description: string;
  url: string;
  image: StaticImageData;
}

export const projects: Project[] = [
  {
    name: 'Notes App',
    description: 'Movable Notes App written in React & MUI',
    url: 'https://notes.jallison.co.uk',
    image: notesApp
  },
  {
    name: 'ARMA Reforger Config Editor',
    description: 'Upload and edit your config.json file here! Written in Next.js.',
    url: 'https://reforger.jallison.co.uk',
    image: reforger
  },
  {
    name: 'This Portfolio Website',
    description: `GitHub Repo of this Website's Code, written in Next.js.`,
    url: 'https://github.com/JohnAllis0n/next.jallison.co.uk',
    image: portfolio
  },
  {
    name: 'CSG Gaming Group Website',
    description: 'Website I created for my gaming group.',
    url: 'https://csgcommunity.com',
    image: csg

  },
  {
    name: 'npp-sqf',
    description: `Notepad++ Syntax Highlighting for ARMA's scripting language.`,
    url: 'https://github.com/JohnAllis0n/npp-sqf',
    image: nppSqf
  },
  {
    name: 'Knockout.js Context Debugger',
    description: 'Current maintainer for chrome dev tools extension Knockout.js apps.',
    url: 'https://github.com/JohnAllis0n/chromeextensions-knockoutjs',
    image: knockout
  },
  {
    name: 'DayZ Startup Script',
    description: 'The best script for creating a DayZ server, a .bat file for all your DayZ Server startup needs!',
    url: 'https://github.com/JohnAllis0n/DayZ-Startup-and-Restart-Script',
    image: dayz
  },
  {
    name: `Baro Ki'teer Shopping List`,
    description: `A simple shopping list for Baro Ki'teer, the Void Trader in Warframe.`,
    url: 'https://voidtrader.observer',
    image: baro
  },
  {
    name: 'Baro Ki\'teer Messenger App',
    description: 'A KIM inspired Windows 95 style messenger app for when Baro Ki\'teer is in town.',
    url: 'https://whenbaro.jallison.co.uk',
    image: whenbaro
  },
  {
    name: 'Worst Girl Generator',
    description: 'Inspired by Slayyyter\'s Worst Girl Generator, this is a simple web app that generates a random worst girl for you.',
    url: 'https://wgia.jallison.co.uk',
    image: wgia
  },
  {
    name: 'Spotify Playlist Name Randomiser',
    description: 'Randomizes the name of your Spotify playlists on a schedule.',
    url: 'https://randomiser.jallison.co.uk',
    image: randomiser
  }
]
