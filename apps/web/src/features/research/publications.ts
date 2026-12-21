// Research outputs shown on /research, on the home page and in the command menu.
// Details were taken from the PDFs in public/academic-writings. Summaries are short
// paraphrases written for this site; the full abstracts are in the papers.

export type PublicationType = 'journal' | 'review' | 'thesis'

export type PublicationAuthor = {
  given: string
  family: string
  /** Name as printed in the paper, when it differs from "given family". */
  display?: string
  /** Marks the site owner so the name can be highlighted. */
  me?: boolean
}

export type Publication = {
  slug: string
  type: PublicationType
  title: string
  authors: PublicationAuthor[]
  year: number
  /** Used for ordering inside a year. */
  sortDate: string
  venue: string
  volume?: string
  issue?: string
  pages?: string
  doi?: string
  issn?: string
  /** For theses: degree and awarding institution. */
  degree?: string
  institution?: string
  pdf: string
  keywords: string[]
  summary: string
  peerReviewed: boolean
  relatedProject?: string
  featured?: boolean
}

const ME: PublicationAuthor = { given: 'Toyyib Olaitan', family: 'Olanrewaju', me: true }
const ISIAKA: PublicationAuthor = { given: 'Rafiu Mope', family: 'Isiaka' }
const JIMOH: PublicationAuthor = { given: 'Muhammed Kamaldeen', family: 'Jimoh' }
const ABDULSALAM: PublicationAuthor = { given: 'Sulaiman Olaniyi', family: 'Abdulsalam' }
const N_BABATUNDE: PublicationAuthor = { given: 'Nathaniel Akinbowale', family: 'Babatunde' }
const LIMAN: PublicationAuthor = { given: 'Ayuba', family: 'Liman' }
const JAFAR: PublicationAuthor = { given: 'Aminu', family: 'Jafar' }
const GIRO: PublicationAuthor = { given: 'Mustapha Abubakar', family: 'Giro' }

const JIRBDAI = 'Journal of Institutional Research, Big Data Analytics and Innovation'
const KWASU = 'Kwara State University, Malete'

export const PUBLICATIONS: Publication[] = [
  {
    slug: 'enhanced-arithmetic-optimization-fog-cloud-scheduling',
    type: 'journal',
    title: 'An Enhanced Arithmetic Optimization Algorithm for Efficient Task Scheduling in Fog–Cloud Computing',
    authors: [LIMAN, ISIAKA, N_BABATUNDE, JAFAR, ME, GIRO],
    year: 2026,
    sortDate: '2026-06-02',
    venue: JIRBDAI,
    volume: '2',
    issue: '2',
    doi: '10.5281/zenodo.21095167',
    pdf: '/academic-writings/publication/6-ayuba-et-al-2026.pdf',
    keywords: [
      'Fog–cloud computing',
      'Task scheduling',
      'Arithmetic optimization',
      'VM allocation',
      'Energy efficiency',
    ],
    summary:
      'Proposes an Enhanced Arithmetic Optimization Algorithm (EAOA) with dynamic inertia weights, mutation coefficients and a triangular mutation strategy for virtual-machine allocation in fog–cloud environments. On NASA iPSC workload traces it lowers makespan and energy use compared with existing algorithms.',
    peerReviewed: true,
  },
  {
    slug: 'entrepreneurship-potential-prediction-review',
    type: 'review',
    title: 'Systematic Literature Review on Entrepreneurship Potential Prediction',
    authors: [{ given: 'Yunusa Alagbe', family: 'Raji', display: 'Raji Yunusa Alagbe' }, ISIAKA, ABDULSALAM, ME],
    year: 2026,
    sortDate: '2026-06-01',
    venue: JIRBDAI,
    volume: '2',
    issue: '2',
    pages: '306–326',
    doi: '10.5281/zenodo.21135607',
    pdf: '/academic-writings/publication/5-raji-et-al-2026.pdf',
    keywords: ['Machine learning', 'Entrepreneurship', 'Systematic review', 'PRISMA 2020', 'Explainable AI'],
    summary:
      'A PRISMA 2020 review of 48 peer-reviewed studies on predicting entrepreneurial potential with machine learning. Hybrid and ensemble models consistently outperform traditional statistical methods, and the review maps the strongest predictors and the methodological gaps.',
    peerReviewed: true,
  },
  {
    slug: 'ai-tools-african-narratives',
    type: 'journal',
    title:
      'Assessing the Adequacy of Artificial Intelligence Tools for African Narratives: Towards Responsible and Culturally Inclusivity',
    authors: [ISIAKA, JIMOH, ABDULSALAM, ME],
    year: 2025,
    sortDate: '2025-12-01',
    venue: 'FUW Trends in Science & Technology Journal',
    volume: '10',
    issue: '3',
    pages: '30–38',
    issn: '2408-5162',
    pdf: '/academic-writings/publication/2-rafiu-et%20al-2025.pdf',
    keywords: [
      'Responsible AI',
      'AI bias',
      'African narratives',
      'Low-resource languages',
      'Natural language processing',
    ],
    summary:
      'Evaluates how well ChatGPT, DeepSeek, Gemini and Perplexity represent African narratives, using 39 prompts rated by subject experts for accuracy, adequacy and credibility. It finds a “white as default” bias and weak handling of African languages and idioms, and proposes a roadmap for responsible AI in African contexts.',
    peerReviewed: true,
    featured: true,
  },
  {
    slug: 'fog-cloud-task-scheduling-review',
    type: 'review',
    title: 'Systematic Review of Task Scheduling in Fog–Cloud Computing: Machine Learning and Metaheuristic Approaches',
    authors: [LIMAN, ISIAKA, N_BABATUNDE, JAFAR, ME, GIRO],
    year: 2025,
    sortDate: '2025-11-30',
    venue: JIRBDAI,
    volume: '1',
    issue: '4',
    pages: '380–420',
    doi: '10.5281/zenodo.18407391',
    pdf: '/academic-writings/publication/3-ayuba-et-al-2025.pdf',
    keywords: ['Fog–cloud computing', 'Task scheduling', 'Metaheuristics', 'Machine learning', 'Quality of service'],
    summary:
      'Reviews task-scheduling techniques for fog–cloud computing published between 2018 and 2025, organized into a taxonomy of machine-learning, heuristic and metaheuristic approaches. Energy consumption and makespan dominate the metrics, and hybrid AI approaches show the most promise.',
    peerReviewed: true,
  },
  {
    slug: 'msc-dissertation-automated-proctoring',
    type: 'thesis',
    title: 'An Enhanced Web-Based Examination System using Automated Proctoring with Background Activity Detection',
    authors: [ME],
    year: 2025,
    sortDate: '2025-11-15',
    venue: KWASU,
    degree: 'M.Sc. dissertation',
    institution: KWASU,
    pdf: '/academic-writings/dissertation/proctoring-dissertation.pdf',
    keywords: [
      'Automated proctoring',
      'Multimodal monitoring',
      'Facial recognition',
      'Voice activity detection',
      'Academic integrity',
    ],
    summary:
      'The M.Sc. dissertation behind ProctorAI: a web-based examination system that combines visual, audio and behavioral monitoring to flag possible misconduct during remote exams in real time.',
    peerReviewed: false,
    relatedProject: 'proctorai',
  },
  {
    slug: 'hepatitis-b-detection-mslbp-cnn',
    type: 'journal',
    title:
      'An Improved Automated Detection Approach to Hepatitis B Virus Using Multi-Scale Local Binary Pattern-Convolutional Neural Network (MSLBP-CNN)',
    authors: [
      { given: 'Adedeji Micheal', family: 'Tolorunju' },
      { given: 'Ronke Seyi', family: 'Babatunde' },
      { given: 'Akinbowale Nathaniel', family: 'Babatunde' },
      { given: 'Tunde Okoli', family: 'Abdullahi' },
      { given: 'Umar Adewale', family: 'Hassan' },
      ME,
    ],
    year: 2025,
    sortDate: '2025-09-01',
    venue: 'KWASU Journal of Information, Communication and Technology',
    volume: '4',
    issue: '1',
    pages: '47–53',
    pdf: '/academic-writings/publication/7-adedeji-et-al-2026.pdf',
    keywords: [
      'Hepatitis B virus',
      'Medical image analysis',
      'Local binary patterns',
      'Convolutional neural network',
      'Deep learning',
    ],
    summary:
      'Combines multi-scale local binary patterns with a convolutional neural network to detect hepatitis B virus from liver imaging data (TCGA-LIHC), reaching 98.6% accuracy and an AUC of 0.99 and outperforming CNN, random forest and naïve Bayes baselines.',
    peerReviewed: true,
  },
  {
    slug: 'web-based-examination-automated-proctoring',
    type: 'journal',
    title: 'An Enhanced Web-Based Examination System using Automated Proctoring and Background Activity Detection',
    authors: [ME, ISIAKA, { given: 'Seyi Ronke', family: 'Babatunde' }, JIMOH, N_BABATUNDE],
    year: 2025,
    sortDate: '2025-08-20',
    venue: JIRBDAI,
    volume: '1',
    issue: '3',
    pages: '279–304',
    doi: '10.5281/zenodo.16911228',
    pdf: '/academic-writings/publication/1-toyyib-et-al-2025.pdf',
    keywords: [
      'Automated proctoring',
      'Voice activity detection',
      'Background activity detection',
      'YOLO',
      'Server-sent events',
    ],
    summary:
      'Designs and builds a web-based exam platform with multimodal automated proctoring: face verification, webcam analysis for phones, extra people and head or eye movement, browser-focus tracking, and background-audio analysis with voice activity detection. Functional testing showed 72% overall accuracy, with individual detection modules above 90%.',
    peerReviewed: true,
    relatedProject: 'proctorai',
    featured: true,
  },
  {
    slug: 'ai-driven-proctoring-disruptive-sounds',
    type: 'journal',
    title:
      'Implementing an AI-Driven Proctoring System: Real-Time Detection of Disruptive Sounds and Unauthorized Visual Infractions',
    authors: [
      { given: 'O. S.', family: 'Isiaka' },
      { given: 'F. S.', family: 'Oyedepo' },
      { given: 'S. I.', family: 'Ismail' },
      ME,
      { given: 'R.', family: 'Ademola' },
    ],
    year: 2024,
    sortDate: '2024-11-26',
    venue: 'International Journal of Engineering Research and Development',
    volume: '20',
    issue: '11',
    pages: '1416–1423',
    issn: '2278-067X',
    pdf: '/academic-writings/publication/4-olanrewaju-et%20al-2024.pdf',
    keywords: [
      'AI-based proctoring',
      'Sound detection',
      'Convolutional neural network',
      'YOLOv4',
      'Real-time monitoring',
    ],
    summary:
      'An AI proctoring system that detects disruptive sounds with a convolutional neural network and unauthorized items with YOLOv4 in real time, reaching 92.5% and 94.7% accuracy respectively in a simulated exam environment.',
    peerReviewed: true,
    relatedProject: 'proctorai',
    featured: true,
  },
  {
    slug: 'bsc-project-data-cryptography',
    type: 'thesis',
    title: 'Design and Implementation of Data Cryptography System',
    authors: [ME],
    year: 2020,
    sortDate: '2020-09-01',
    venue: KWASU,
    degree: 'B.Sc. project',
    institution: KWASU,
    pdf: '/academic-writings/project/cryptography-project.pdf',
    keywords: ['Cryptography', 'Encryption', 'AES', 'Substitution cipher', 'Data security'],
    summary:
      'A web application in which registered users encrypt and decrypt messages with a keyword mono-alphabetic substitution cipher and the Advanced Encryption Standard (AES), protecting sensitive documents from unauthorized access.',
    peerReviewed: false,
    relatedProject: 'cryptography',
  },
]

export const PUBLICATION_TYPES: PublicationType[] = ['journal', 'review', 'thesis']

export function sortPublications(publications: Publication[]) {
  return publications.toSorted((a, b) => b.sortDate.localeCompare(a.sortDate))
}

export function findPublication(slug: string) {
  return PUBLICATIONS.find((publication) => publication.slug === slug) ?? null
}

export function getFeaturedPublications(limit = 3) {
  return sortPublications(PUBLICATIONS.filter((publication) => publication.featured)).slice(0, limit)
}

export function getAdjacentPublication(slug: string) {
  const sorted = sortPublications(PUBLICATIONS)
  const index = sorted.findIndex((publication) => publication.slug === slug)
  if (index === -1 || sorted.length < 2) return null
  return sorted[(index + 1) % sorted.length] ?? null
}

export function getAuthorName(author: PublicationAuthor) {
  return author.display ?? `${author.given} ${author.family}`
}

/** First author of a paper. Sole-authored theses are not counted. */
export function isLeadAuthor(publication: Publication) {
  return publication.type !== 'thesis' && publication.authors[0]?.me === true
}

export function getJournalCount(publications: Publication[]) {
  return new Set(
    publications.filter((publication) => publication.type !== 'thesis').map((publication) => publication.venue),
  ).size
}

export function getDoiUrl(doi: string) {
  return `https://doi.org/${doi}`
}
