import CSS from '@/components/technologies/CSS';
import Docker from '@/components/technologies/Docker';
import ExpressJs from '@/components/technologies/ExpressJs';
import FastAPI from '@/components/technologies/FastAPI';
import Github from '@/components/technologies/Github';
import Html from '@/components/technologies/Html';
import JavaScript from '@/components/technologies/JavaScript';
import Mapbox from '@/components/technologies/Mapbox';
import MongoDB from '@/components/technologies/MongoDB';
import NextJs from '@/components/technologies/NextJs';
import NodeJs from '@/components/technologies/NodeJs';
import PostgreSQL from '@/components/technologies/PostgreSQL';
import Postman from '@/components/technologies/Postman';
import Python from '@/components/technologies/Python';
import ReactIcon from '@/components/technologies/ReactIcon';
import TailwindCss from '@/components/technologies/TailwindCss';
import ThreeJs from '@/components/technologies/ThreeJs';
import TypeScript from '@/components/technologies/TypeScript';
import { Project } from '@/types/project';

export const projects: Project[] = [
  {
    title: 'FundLedger',
    description:
      'Mutual fund transfer agency book of record in PostgreSQL 16 (PL/pgSQL, audit triggers) exposed over REST, JSON-RPC 2.0 and SOAP 1.1 (WSDL/XSD).',
    image: '/project/fundledger.png',
    video: '',
    link: 'https://github.com/arpan-tanwar/fundledger',
    technologies: [
      { name: 'Python', icon: <Python key="python" /> },
      { name: 'FastAPI', icon: <FastAPI key="fastapi" /> },
      { name: 'PostgreSQL', icon: <PostgreSQL key="postgresql" /> },
      { name: 'Docker', icon: <Docker key="docker" /> },
      { name: 'Postman', icon: <Postman key="postman" /> },
      { name: 'GitHub Actions', icon: <Github key="github" /> },
    ],
    github: 'https://github.com/arpan-tanwar/fundledger',
    live: '',
    details: true,
    projectDetailsPageSlug: '/projects/fundledger',
    isWorking: true,
  },
  {
    title: 'Animathic',
    description:
      'Converts natural-language math prompts into Manim animations by generating Python scene code with an LLM and rendering via Manim.',
    image: '/project/animathic.png',
    video: '', // Keeping video section as requested
    link: 'https://animathic.vercel.app/',
    technologies: [
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Python', icon: <Python key="python" /> },
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'Tailwind', icon: <TailwindCss key="tailwindcss" /> },
      { name: 'FastAPI', icon: <FastAPI key="fastapi" /> },
      { name: 'PostgreSQL', icon: <PostgreSQL key="postgresql" /> },
      { name: 'Docker', icon: <Docker key="docker" /> },
    ],
    github: 'https://github.com/arpan-tanwar/animathic',
    live: 'https://animathic.vercel.app/',
    details: true,
    projectDetailsPageSlug: '/projects/animathic',
    isWorking: false, // the site shows samples only; set to true if the API is hosted
  },
  {
    title: 'Cosmic Clock',
    description:
      '3D solar system with a clock you can set to any date, a guided tour and a quiz. Built on Solaris by Huw Roberts.',
    image: '/project/cosmic-clock.png',
    video: '', // Keeping video section as requested
    link: 'https://space-cosmic-clock.vercel.app/',
    technologies: [
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'JavaScript', icon: <JavaScript key="javascript" /> },
      { name: 'Three.js', icon: <ThreeJs key="threejs" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    ],
    github: 'https://github.com/arpan-tanwar/CosmicClock',
    live: 'https://space-cosmic-clock.vercel.app/',
    details: true,
    projectDetailsPageSlug: '/projects/cosmic-clock',
    isWorking: true,
  },
  {
    title: 'Comfort Cove',
    description:
      'Full-stack listings app: sign-up and login, create, edit and delete listings, image upload, reviews, and maps.',
    image: '/project/comfort-cove.png',
    video: '', // Keeping video section as requested
    link: 'https://comfortcove-33pi.onrender.com/listings',
    technologies: [
      { name: 'HTML', icon: <Html key="html" /> },
      { name: 'CSS', icon: <CSS key="css" /> },
      { name: 'JavaScript', icon: <JavaScript key="javascript" /> },
      { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
      { name: 'Express', icon: <ExpressJs key="express" /> },
      { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
      { name: 'Mapbox', icon: <Mapbox key="mapbox" /> },
    ],
    github: 'https://github.com/arpan-tanwar/ComfortCove',
    live: 'https://comfortcove-33pi.onrender.com/listings',
    details: true,
    projectDetailsPageSlug: '/projects/comfort-cove',
    isWorking: true,
  },
];

// Small practice projects. Listed on /projects without cards or case studies.
export const miniGames = [
  {
    title: 'Guess My Number',
    description: 'Find the secret number between 1 and 20.',
    live: 'https://arpan-tanwar-guess-my-number.netlify.app/',
    github: 'https://github.com/arpan-tanwar/guess-my-number',
  },
  {
    title: 'Pig Game',
    description: 'Two-player dice game, first to 100 wins.',
    live: 'https://arpan-tanwar-pig-game.netlify.app/',
    github: 'https://github.com/arpan-tanwar/pig-game',
  },
];
