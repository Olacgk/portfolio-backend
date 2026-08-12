import { createServer } from 'http';

const canned = {
  choices: [
    {
      message: {
        content: JSON.stringify({
          about: {
            name: 'Jean Dupont',
            title: 'Développeur Full-Stack',
            bio: 'Développeur full-stack passionné par les architectures propres et le web moderne.',
            email: 'jean.dupont@example.com',
            phone: '+33 6 12 34 56 78',
            location: 'Paris, France',
            photoUrl: null,
            githubUrl: 'https://github.com/jeandupont',
            linkedinUrl: 'https://linkedin.com/in/jeandupont',
            websiteUrl: 'https://portfolio.example.com',
          },
          experiences: [
            {
              company: 'TechCorp',
              role: 'Développeur Full-Stack',
              description: "Développement d'applications web en NestJS et React.",
              location: 'Paris',
              startDate: '2021-03',
              endDate: null,
              current: true,
            },
            {
              company: 'StartupLab',
              role: 'Développeur Junior',
              description: 'Création de fonctionnalités backend et API REST.',
              location: 'Lyon',
              startDate: '2019-01',
              endDate: '2021-02',
              current: false,
            },
          ],
          education: [
            {
              school: 'EPITECH',
              degree: "Diplôme d'ingénieur",
              fieldOfStudy: 'Informatique',
              description: 'Programmation, algorithmique, gestion de projet.',
              startDate: '2015-09',
              endDate: '2018-09',
              current: false,
            },
          ],
          skills: [
            { name: 'TypeScript', category: 'Langages', level: 5 },
            { name: 'NestJS', category: 'Frameworks', level: 4 },
            { name: 'PostgreSQL', category: 'Base de données', level: 4 },
          ],
        }),
      },
    },
  ],
};

const server = createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => (body += chunk));
  req.on('end', () => {
    if (req.url?.includes('chat/completions')) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(canned));
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'not found' }));
    }
  });
});

server.listen(9999, '0.0.0.0', () => console.log('mock AI listening on 9999'));
