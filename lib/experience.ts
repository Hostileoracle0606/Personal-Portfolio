import { ExperienceEntry } from './types/experience'

export const experience: ExperienceEntry[] = [
  {
    slug: 'trndg-swe',
    kind: 'ROLE',
    title: 'Software Engineering Intern',
    org: 'TRNDG',
    start: '2026-02',
    end: 'Present',
    status: 'ACTIVE',
    bullets: [
      'Engineered a multi-stage computer vision pipeline for the creator marketing/USDC payout flow, validating TRNDG overlay usage in TikTok submissions with 100% precision across adversarial cases and reducing per-reel validation latency 74–83% via early-exit sliding-window aggregation.',
      'Architected a scalable rewards engine pairing BullMQ-batched payout jobs (reducing transaction volume from N to 1) with an idempotent PostgreSQL ledger built on database-enforced constraints and a 4-state lifecycle, eliminating duplicate-payout risk and ensuring 100% auditability across high-frequency referral and fee-sharing distributions.',
      'Hardened backend reliability with 2K+ lines of Jest coverage across 50+ edge cases and structured error contracts distinguishing infrastructure failures from negative outcomes, enabling differentiated retry policies in downstream payout workers and ensuring 100% logic consistency for critical financial services.',
    ],
    tags: ['typescript', 'bullmq', 'postgres', 'jest', 'fintech'],
    link: 'https://www.trndg.xyz/',
  },
  {
    slug: 'npci-pm',
    kind: 'ROLE',
    title: 'Product Management Intern',
    org: 'National Payments Corporation of India',
    start: '2025-05',
    end: '2025-07',
    status: 'COMPLETED',
    bullets: [
      'Engineered a Java-based automated validation pipeline supporting 80+ partners — driving an 8× increase in validation lifecycle velocity (saved ~180 hrs/month) on high-value process flows.',
      'Generated a 130% boost in partner integration throughput, accelerating rollout cycles from 3–4 weeks down to 1–2 weeks.',
      'Developed and rigorously tested RESTful APIs to ensure reliable, high-volume bill-payment workflows.',
    ],
    tags: ['java', 'rest', 'automation', 'payments'],
    link: 'https://www.linkedin.com/company/national-payments-corporation-of-india/',
  },
  {
    slug: 'uwaterloo-cs',
    kind: 'EDUCATION',
    title: 'Bachelor of Computer Science',
    org: 'University of Waterloo',
    start: '2024-09',
    end: '2029-09',
    status: 'ONGOING',
    bullets: [
      "President's Scholarship of Distinction (2024).",
      'Currently 2A. Available for Fall 2026 co-op.',
    ],
    tags: ['cs', 'waterloo'],
    link: 'https://www.linkedin.com/school/university-of-waterloo/',
  },
  {
    slug: 'tt-publication',
    kind: 'PUBLICATION',
    title: 'Technology Transfer Across Industries Over the Years',
    org: 'Independent Research',
    start: '2024',
    end: '2024',
    status: 'PUBLISHED',
    bullets: [
      'Systemically analyzed Technology Transfer methodologies across Military, Academia, and Research — detailing the commercialization pipeline of foundational architectures, including the evolution of ARPANET to the modern Internet and the spin-off of IoT frameworks from embedded web technology.',
      'Modeled strategic innovation drivers through qualitative and quantitative case studies, demonstrating how TT maximizes resource utilization (e.g., biomimicry applications) and detailing the market role of planned obsolescence in generating demand and incentivizing rapid iteration cycles for next-generation consumer technology.',
    ],
    tags: ['research', 'technology-transfer', 'innovation'],
  },
]

export const skills = {
  Languages: ['Python', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'C'],
  Frameworks: ['React.js', 'Node.js', 'Flask', 'Django', 'FastAPI', 'Kotlin (Jetpack Compose)'],
  Tools: ['LlamaIndex', 'Neo4j', 'Docker', 'JIRA', 'Linux', 'Postman', 'Figma', 'Cursor'],
  Libraries: ['Matplotlib', 'OpenCV', 'NumPy', 'Pandas', 'Keras', 'TensorFlow', 'Selenium', 'BeautifulSoup'],
}
