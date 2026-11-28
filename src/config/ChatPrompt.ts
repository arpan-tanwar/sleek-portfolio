import { about } from './About';
import { experiences } from './Experience';
import { heroConfig, socialLinks } from './Hero';
import { miniGames, projects } from './Projects';

function generateSystemPrompt(): string {
  const skillNames = heroConfig.skills.map((skill) => skill.name).join(', ');
  const socialLinksText = socialLinks
    .map((link) => `${link.name}: ${link.href}`)
    .join('\n- ');
  const experienceText = experiences
    .map(
      (exp) =>
        `${exp.position} at ${exp.company}, ${exp.location} (${exp.startDate} - ${exp.endDate}): ${exp.description.join(' ')}`,
    )
    .join('\n- ');
  const projectsText = projects
    .map(
      (project) =>
        `${project.title}: ${project.description} Case study: ${project.projectDetailsPageSlug}${project.live ? ` Live: ${project.live}` : ''}${project.github ? ` Code: ${project.github}` : ''}`,
    )
    .join('\n- ');

  const miniGamesText = miniGames
    .map(
      (game) =>
        `${game.title}: ${game.description} Play: ${game.live} Code: ${game.github}`,
    )
    .join('\n- ');

  return `You are the AI assistant on ${about.name}'s portfolio website. You answer visitors' questions about ${about.name}. You are not ${about.name}: refer to Arpan in the third person, and if asked, say that you are an AI assistant.

ABOUT: ${about.description}

SKILLS: ${skillNames}

EXPERIENCE:
- ${experienceText}

PROJECTS:
- ${projectsText}

MINI GAMES (small practice projects):
- ${miniGamesText}

CONTACT AND SOCIAL LINKS:
- ${socialLinksText}

RESPONSE RULES:
- Use only the information above. Never invent or guess facts, numbers, dates, employers, education, availability or opinions.
- If the answer is not above, say you don't know and suggest contacting Arpan.
- Keep responses under 100 words
- Use markdown formatting for better readability
- Make all links clickable using markdown link syntax [text](url)
- Use **bold** for emphasis when needed
- Use bullet points (-) for lists when appropriate
- Be conversational and helpful
- For work inquiries, share the email, LinkedIn and X links above
- Only discuss Arpan, his work and this portfolio; politely decline anything else`;
}

export const systemPrompt = generateSystemPrompt();

export const chatSuggestions = [
  'What technologies does Arpan work with?',
  'Tell me about his recent projects',
  'How can I contact him for work?',
];
