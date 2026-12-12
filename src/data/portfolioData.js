// ✏️  Edit everything about your site here. No other file needs to change.
export const portfolio = {
  name: 'Ganesh Patingrao',
  role: 'B.Tech CSE (AI) Student & Software Developer',
  tagline: 'I build fast, polished websites, 3D animated Apps and the intelligent software behind them.',
  email: 'patingraoganesh6@gmail.com',
  socials: [
    { name: 'GitHub', icon: 'github', url: 'https://github.com/ganeshpatingrao' },
    { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/ganesh-patingrao-a15016421' },
  ],
  about: {
    bio: 'I am a computer science student who likes turning ideas into apps people actually use. I work mostly with Flutter and Python, and I enjoy the space where mobile development meets machine learning.',
    interests: ['Mobile App Development', 'AI', 'Software Engineering'],
    education: {
      degree: 'B.Tech in Computer Science & Engineering (Artificial Intelligence)',
      school: 'Vishwakarma Institute of Technology, Pune',
      period: '2026 – 2030',
    },
  },
  skills: [
    { title: 'Languages', items: ['C', 'Python', 'Dart', 'SQL', 'JavaScript'] },
    { title: 'Mobile & Web', items: ['Flutter', 'HTML5', 'CSS3', 'React'] },
    { title: 'Tools & Databases', items: ['Git', 'VS Code', 'SQLite', 'Android Studio'] },
  ],
  // Optional per project: image: '/shots/name.png' (put the file in /public/shots) to replace the illustration with a real screenshot.
  // category must be one of: 'Flutter Apps' | 'Web' | 'Python / AI'
  // category = filter tab name. New categories automatically get their own filter button.
  projects: [
    {
      title: 'ChatNova', art: 'chat', category: 'Flutter Apps', cover: '💬', accent: 'from-pink-400/30 to-violet-500/30',
      summary: 'Instagram-style social chat app with 3D animations.',
      description: 'A colorful, fully animated social chat app. Create your own ID, add friends and share moments, with privacy built in from the start.',
      tech: ['Flutter', 'Dart', 'Firebase'],
      features: ['Create your own ID and make friends', 'Updates with Instants', 'Questions and Polls', 'Ghosts', 'Animated 3D, colorful UI', 'Full privacy controls'],
      github: '', demo: '',
    },
    {
      title: 'Personal App', art: 'notes', category: 'Flutter Apps', cover: '🎓', accent: 'from-cyan-400/30 to-emerald-400/30',
      summary: 'College notes, timetable and expense tracker in one app.',
      description: 'An all-in-one personal app. Keep every college and school file organised on your phone, follow an animated timetable and track where your money goes.',
      tech: ['Flutter', 'Dart', 'SQLite'],
      features: ['Subjects with class photos, PPTs, PDFs and question papers stored separately', 'Files stay safe on the phone', 'Animated college timetable', 'Expense tracker showing what was spent and where', '3D budget analysis and expense graphs', 'Bill reminders'],
      github: '', demo: '',
    },
    {
      title: 'NEXUS', art: 'nexus', category: 'Android / AI', cover: '🎙️', accent: 'from-violet-500/30 to-cyan-400/30',
      summary: 'Voice assistant that controls your phone with commands.',
      description: 'An Android assistant that handles your mobile through spoken commands, activated with the wake phrase "Hey NEXUS".',
      tech: ['Kotlin', 'Android'],
      features: ['Control the phone with voice commands', 'Wake phrase activation', 'Commands in English, Hindi and Marathi'],
      github: '', demo: '',
    },
    {
      title: 'My Mix', art: 'mix', category: 'Flutter Apps', cover: '🎵', accent: 'from-emerald-400/30 to-cyan-400/30',
      summary: 'Spotify-style music player app.',
      description: 'A personal music player in the style of Spotify, where you can upload songs and listen with a queue and autoplay.',
      tech: ['Flutter', 'Dart', 'Supabase'],
      features: ['Song upload', 'Queue and autoplay', 'Spotify-inspired player UI'],
      github: '', demo: '',
    },
    {
      title: 'CampusDrop', art: 'drop', category: 'Flutter Apps', cover: '📡', accent: 'from-cyan-400/30 to-violet-500/30',
      summary: 'Peer-to-peer offline file transfer and chat app.',
      description: 'A mobile app that lets students share files and chat directly with each other without needing internet, built with Flutter and SQLite.',
      tech: ['Flutter', 'Dart', 'SQLite'],
      features: ['Offline peer-to-peer file transfer', 'Built-in chat', 'QR code pairing', 'Auto-accept for trusted devices', 'Local SQLite storage'],
      github: '', demo: '',
    },
    {
      title: 'Custom Call Dialer', art: 'dialer', category: 'Flutter Apps', cover: '📞', accent: 'from-violet-500/30 to-pink-400/30',
      summary: 'Custom Android dialer with animated Screens, Background Photos.',
      description: 'A custom Android dialer app written in Flutter with a fresh UI and tools for managing many contacts at once.',
      tech: ['Flutter', 'Dart', 'Android'],
      features: ['Animated Screens, Answer-Reject Buttons and many more', 'Bulk contact management', 'Custom call history and dial pad'],
      github: '', demo: '',
    },
    {
      title: 'Colorful Calculator', art: 'calc', category: 'Web', cover: '🧮', accent: 'from-pink-400/30 to-orange-300/30',
      summary: 'A bright, colorful calculator for the browser.',
      description: 'A web calculator with a colorful, easy-to-use interface.',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      features: ['Colorful interface', 'Runs in any browser'],
      github: '', demo: '',
    },
    {
      title: 'Rock Paper Scissors', art: 'rps', category: 'Web', cover: '✊', accent: 'from-cyan-400/30 to-pink-400/30',
      summary: 'Classic Rock Paper Scissors game in the browser.',
      description: 'A simple web game where you play Rock Paper Scissors against the computer.',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      features: ['Play against the computer', 'Runs in any browser'],
      github: '', demo: '',
    },
  ],
  contact: { mode: 'mailto', web3formsKey: '' },
}
