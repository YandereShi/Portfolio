import placeholder from '../assets/placeholder.jpg'
import InteraScie from '../assets/InteraScie.png'
import InteraScieBG from '../assets/InteraScieBG.png'
import Rush from '../assets/Rush.png'

export const projects = [
    {
        slug: 'interascie',
        title: 'InteraScie',
        image: InteraScie,
        background: InteraScieBG,
        date: 'June - October 2026',
        tags: ['Game', 'Website'],

        stack: [
            {
                name: 'Unity',
                icon: 'unity/unity-original.svg'
            },
            {
                name: 'C#',
                icon: 'csharp/csharp-original.svg'
            },
            {
                name: 'JavaScript',
                icon: 'javascript/javascript-original.svg'
            },
            {
                name: 'React',
                icon: 'react/react-original.svg'
            },
            {
                name: 'Supabase',
                icon: 'supabase/supabase-original.svg'
            }
        ],

        platforms: ['PC', 'Mobile', 'Browser'],

        summary: 'InteraScie is a 3D educational game designed for Grade 7 students. It covers four branches of science, including Biology, Chemistry, Physics, and Earth Science. Students can explore virtual laboratories, perform experiments, solve puzzles, and answer quizzes. The game makes learning science more fun and interactive. \n\nThe InteraScie website is designed to help teachers manage students and monitor their learning progress. Teachers can manage classes, create questions, and view student scores and assessment results. Students can also use the website to download the game on Windows and Android devices. The website helps teachers identify areas where students need improvement. \n\n(I made this project as a final project on college (Thesis/Capstone). The game design are based on our client\'s requirements and curriculum.)',
    },
    {
        slug: 'rush',
        title: 'Rush',
        image: Rush,
        background: Rush,
        date: 'November 30, 2026 - December 10, 2026',
        tags: ['Game'],

        stack: [
            {
                name: 'Unity',
                icon: 'unity/unity-original.svg'
            },
            {
                name: 'C#',
                icon: 'csharp/csharp-original.svg'
            }
        ],

        platforms: ['Mobile'],

        summary: 'Rush is a mobile motorcycle game where players ride through traffic and avoid crashing into cars. Players steer left and right by tilting or rotating their phone while the motorcycle automatically moves forward and gains speed. They can tap the skill button to activate their motorcycle\’s special ability. Players can also collect Sparks to unlock new motorcycles and upgrade their skills. The goal is to ride as far as possible without crashing and beat their highest score.'
    },
    {
        slug: 'wala-pa',
        title: 'Wala pa',
        image: placeholder,
        date: 'Baka bukas',
        tags: ['Project']
    }
]
