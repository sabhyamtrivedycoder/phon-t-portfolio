export interface GitHubRepo {
  name: string;
  description: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  fork: boolean;
}

export const PROFILE = {
  name: 'Phon',
  githubUsername: 'phon-t',
  githubUrl: 'https://github.com/phon-t',
  discordHandle: 'pho.t',
  twitterHandle: 'phon_t7',
  twitterUrl: 'https://x.com/phon_t7',
  avatarUrl: 'https://avatars.githubusercontent.com/u/312635675?v=4',
  headline: 'Building quiet tools, desktop companions, and local AI software.',
  bio: 'Developer crafting clean open-source utilities in Rust, TypeScript, and Python. Currently running a custom Discord bot named Circuit in the Rounit server and building an app to run AI models locally.',
};

export const CURRENT_HIGHLIGHTS = [
  {
    id: 'local-model-app',
    kicker: 'CURRENTLY BUILDING',
    title: 'Local Model Runner App',
    status: 'In Progress',
    description:
      'Designing and building a calm, lightweight desktop application for running open-weight AI models directly on local hardware with offline privacy and minimal setup.',
    tags: ['Local Inference', 'Desktop App', 'Privacy-First'],
  },
  {
    id: 'circuit-bot',
    kicker: 'DISCORD BOT • ROUNIT SERVER',
    title: 'Circuit',
    status: 'Active',
    description:
      'Custom Discord bot built and operated inside the Rounit server—handling server utilities, quiet automation, and responsive member commands.',
    tags: ['Discord Bot', 'Rounit Server', 'Automation'],
  },
];

export const INITIAL_REPOS: GitHubRepo[] = [
  {
    name: 'CocoBar',
    description: 'Digital Pet Companion living quietly in your workspace bar.',
    language: 'Rust',
    stargazers_count: 7,
    forks_count: 1,
    html_url: 'https://github.com/phon-t/CocoBar',
    fork: false,
  },
  {
    name: 'pr-ready',
    description:
      'PR-Ready Checker — a Hermes Agent plugin that checks whether a repo is ready for a pull request before you open one.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/phon-t/pr-ready',
    fork: false,
  },
  {
    name: 'Kitawa',
    description: 'A browser like never before, crafted from the ground up in Rust.',
    language: 'Rust',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/phon-t/Kitawa',
    fork: false,
  },
  {
    name: 'ASCII-art',
    description: 'Beautiful terminal and web ASCII animations built with TypeScript.',
    language: 'TypeScript',
    stargazers_count: 1,
    forks_count: 0,
    html_url: 'https://github.com/phon-t/ASCII-art',
    fork: false,
  },
  {
    name: 'Catfish',
    description: 'A playful catfish desktop pet written in Python.',
    language: 'Python',
    stargazers_count: 1,
    forks_count: 0,
    html_url: 'https://github.com/phon-t/Catfish',
    fork: false,
  },
];
