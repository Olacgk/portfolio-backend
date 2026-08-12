import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DomainException } from '../../../../shared/domain/exceptions/domain.exception';
import { CvExtractionData } from '../../domain/cv-extraction.types';
import { CvAiStructurer } from '../../application/ports/cv-extractor';

const SYSTEM_PROMPT =
  "Tu es un assistant spécialisé dans l'extraction de données structurées depuis un CV. " +
  'Réponds uniquement avec un objet JSON valide, sans texte autour, sans blocs de code.';

const USER_PROMPT = `
Extrais depuis le texte de CV ci-dessous les données structurées suivantes, au format JSON exact :

{
  "about": {
    "name": string | null,
    "title": string | null,            // poste / intitulé du profil
    "bio": string | null,              // résumé / profil (2-4 phrases)
    "email": string | null,
    "phone": string | null,
    "location": string | null,         // ville, pays
    "photoUrl": string | null,         // URL si présente
    "githubUrl": string | null,
    "linkedinUrl": string | null,
    "websiteUrl": string | null
  },
  "experiences": [
    {
      "company": string,
      "role": string,                  // intitulé du poste
      "description": string | null,    // missions/réalisations résumées
      "location": string | null,
      "startDate": string | null,      // format "AAAA-MM"
      "endDate": string | null,        // "AAAA-MM", ou null si poste actuel
      "current": boolean
    }
  ],
  "education": [
    {
      "school": string,
      "degree": string,                // intitulé du diplôme
      "fieldOfStudy": string | null,
      "description": string | null,
      "startDate": string | null,      // "AAAA-MM"
      "endDate": string | null,
      "current": boolean
    }
  ],
  "skills": [
    {
      "name": string,
      "category": string | null,       // ex: Langages, Frameworks, Outils, Base de données, Soft skills
      "level": number | null           // niveau estimé de 1 à 5
    }
  ]
}

Règles :
- Renseigne uniquement ce qui est présent dans le CV ; sinon null.
- Les dates doivent être au format "AAAA-MM" ; si seule l'année est connue, utilise "AAAA-01".
- Regroupe les compétences par catégorie pertinente (Langages, Frameworks, Base de données, Outils, Méthodologies, Soft skills...).
- Si un champ obligatoire (company, role, school, degree, name) est absent, mets une chaîne vide.
- Réponds avec UN SEUL objet JSON valide.

--- TEXTE DU CV ---
\${text}
--- FIN DU TEXTE ---
`;

@Injectable()
export class OpenAiCvStructurer implements CvAiStructurer {
  private readonly logger = new Logger(OpenAiCvStructurer.name);

  constructor(private readonly configService: ConfigService) {}

  async structure(text: string): Promise<CvExtractionData> {
    const baseUrl = this.configService.get<string>('ai.baseUrl', 'https://api.openai.com/v1');
    const apiKey = this.configService.get<string>('ai.apiKey', '');
    const model = this.configService.get<string>('ai.model', 'gpt-4o-mini');
    const timeoutMs = this.configService.get<number>('ai.timeoutMs', 60_000);

    if (!apiKey) {
      throw new DomainException(
        'Extraction IA non configurée : renseignez AI_API_KEY (ou AI_BASE_URL pour Ollama/OpenRouter).',
      );
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: USER_PROMPT.replace('${text}', text) },
          ],
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const body = await response.text();
        throw new DomainException(
          `Erreur du service IA (${response.status}) : ${body.slice(0, 300)}`,
        );
      }

      const payload = (await response.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const content = payload.choices?.[0]?.message?.content ?? '';
      return this.parseJson(content);
    } catch (error) {
      if (error instanceof DomainException) {
        throw error;
      }
      throw new DomainException(`Échec de l'extraction IA : ${(error as Error).message}`);
    } finally {
      clearTimeout(timeout);
    }
  }

  private parseJson(content: string): CvExtractionData {
    const trimmed = content
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/```\s*$/, '');
    const start = trimmed.indexOf('{');
    const end = trimmed.lastIndexOf('}');
    if (start === -1 || end === -1 || end <= start) {
      throw new DomainException("L'IA n'a pas renvoyé de JSON exploitable.");
    }
    try {
      return JSON.parse(trimmed.slice(start, end + 1)) as CvExtractionData;
    } catch {
      throw new DomainException("L'IA n'a pas renvoyé de JSON valide.");
    }
  }
}
