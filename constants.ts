import { Course, Project, Badge } from './types';

export const COURSES: Course[] = [
  {
    id: 'html-basics',
    title: 'HTML pour débutants',
    description: 'Apprends à structurer le web. Crée tes premières pages.',
    level: 'Débutant',
    duration: '2h',
    icon: 'Layout',
    lessons: [
      {
        id: 'html-1',
        title: 'Ta première page',
        description: 'Le HTML (HyperText Markup Language) est le langage utilisé pour structurer tout le contenu sur le web. Imagine-le comme le squelette de ton site.\n\nUne page HTML est composée de "balises" (tags). Une balise s\'ouvre avec <nom> et se ferme avec </nom>.\n\nPar exemple, <h1> est utilisé pour le titre principal (Heading 1) et <p> est utilisé pour les paragraphes de texte.',
        language: 'html',
        initialCode: '<!-- Écris ton code ici -->\n',
        instruction: 'Crée un titre <h1> avec le texte "Hello World" et un paragraphe <p> en dessous avec le texte de ton choix.',
        solutionCode: '<h1>Hello World</h1>', 
        hint: 'Utilise les balises <h1>Texte</h1> et <p>Texte</p>.'
      },
      {
        id: 'html-2',
        title: 'Les images',
        description: 'Un site web sans images est un peu triste ! En HTML, on utilise la balise <img> pour afficher des visuels.\n\nContrairement aux titres ou paragraphes, la balise image n\'a pas besoin d\'être fermée. Elle est "orpheline".\n\nElle a besoin d\'un attribut "src" (source) qui indique où trouver l\'image (l\'URL).',
        language: 'html',
        initialCode: '<h1>Mon chat</h1>\n',
        instruction: 'Ajoute une image en dessous du titre avec la source "https://picsum.photos/200/300".',
        solutionCode: '<img',
        hint: 'Utilise la balise <img src="..." />. N\'oublie pas les guillemets autour de l\'URL.'
      }
    ]
  },
  {
    id: 'css-easy',
    title: 'CSS Facile',
    description: 'Donne du style à tes pages. Couleurs, polices et mise en page.',
    level: 'Débutant',
    duration: '3h',
    icon: 'Palette',
    lessons: [
      {
        id: 'css-1',
        title: 'Couleurs et Textes',
        description: 'Le CSS (Cascading Style Sheets) sert à maquiller ton HTML. Si le HTML est le squelette, le CSS est la peau et les vêtements.\n\nOn sélectionne un élément (comme h1) et on lui donne des propriétés (comme color).',
        language: 'html', // We use HTML mode with <style> for simplicity in editor
        initialCode: '<style>\n  h1 {\n    color: black;\n  }\n</style>\n<h1>Ma couleur préférée</h1>',
        instruction: 'Change la couleur du h1 en "blue" (bleu) ou "violet".',
        solutionCode: 'color: blue',
        hint: 'Remplace "black" par "blue" dans le bloc style situé en haut.'
      }
    ]
  },
  {
    id: 'js-simple',
    title: 'JavaScript Simple',
    description: 'Rends tes pages interactives et dynamiques.',
    level: 'Intermédiaire',
    duration: '4h',
    icon: 'Code',
    lessons: []
  },
  {
    id: 'python-logic',
    title: 'Python Logique',
    description: 'Le langage parfait pour débuter la programmation backend et data.',
    level: 'Débutant',
    duration: '4h',
    icon: 'Terminal',
    lessons: []
  },
  {
    id: 'game-dev',
    title: 'Création de Jeux',
    description: 'Crée ton premier jeu simple dans le navigateur.',
    level: 'Intermédiaire',
    duration: '5h',
    icon: 'Gamepad2',
    lessons: []
  },
  {
    id: 'ai-intro',
    title: 'IA pour débutants',
    description: 'Comprendre comment fonctionne l\'intelligence artificielle.',
    level: 'Débutant',
    duration: '2h',
    icon: 'Bot',
    lessons: []
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Site Portfolio',
    description: 'Crée ton propre CV en ligne pour présenter tes compétences.',
    level: 'Débutant',
    tags: ['HTML', 'CSS']
  },
  {
    id: 'p2',
    title: 'Mini-Jeu Clicker',
    description: 'Un jeu où tu dois cliquer le plus vite possible.',
    level: 'Intermédiaire',
    tags: ['JavaScript', 'DOM']
  },
  {
    id: 'p3',
    title: 'Bot Discord Simple',
    description: 'Un bot qui répond à des commandes simples (Python).',
    level: 'Intermédiaire',
    tags: ['Python', 'API']
  }
];

export const BADGES: Badge[] = [
  { id: 'b1', name: 'Premier code', icon: '🥇', description: 'Tu as écrit ta première ligne de code !' },
  { id: 'b2', name: 'Projet terminé', icon: '🥈', description: 'Tu as fini ton premier projet.' },
  { id: 'b3', name: 'Expert HTML', icon: '🏆', description: 'Tu as terminé le cours HTML.' },
  { id: 'b4', name: 'On fire', icon: '🔥', description: '3 jours de suite !' },
];