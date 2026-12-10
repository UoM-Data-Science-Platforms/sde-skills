/**
 * Headline cohort counts for the /outputs hero impact strip.
 */
export const TRAINING_IMPACT = {
  totalBadge: '~70 People Trained & Supported',
  subtitle: 'Developing technical talent across career stages and the wider UK Secure Data Environment community',
  cohorts: [
    {
      count: '8',
      label: 'MSc Students',
      context: 'Applied SDE dissertations & placements',
      cta: 'View projects',
      href: 'student-projects/',
    },
    {
      count: '3',
      label: 'RTP Trainees',
      context: '1-year technical placements',
      cta: 'Meet trainees',
      href: 'rtp-placements/',
    },
    {
      count: '6',
      label: 'In-Post RTPs',
      context: 'Partner SDE engineers supported',
      cta: 'Meet the team',
      href: 'meet-the-team/',
    },
    {
      count: '3',
      label: 'Interns',
      context: 'Early-career health data internships',
      cta: 'See 1 evidence',
      href: '#capacity-capability',
    },
    {
      count: '~50',
      label: 'Retreat Delegates',
      context: 'SDE Forge technical residential',
      cta: 'Explore SDE Forge',
      href: 'retreat/',
    },
  ],
};

/**
 * Public outputs data for /outputs, organised by the Hub's four core outcomes (1–4).
 */
export const OUTPUT_SECTIONS = [
  {
    id: 'capacity-capability',
    code: '1',
    navLabel: 'Capacity & Capability',
    title: 'SDE RTP capacity and capability across career stages',
    lead: 'Building technical talent from postgraduate entry routes through dedicated placements to experienced Secure Data Environment engineers.',
    highlights: [
      {
        heading: 'Postgraduate mentoring & early-career internships',
        detail: 'Supervised 8 master’s student projects and hosted 3 HDR UK Black Interns across partner sites—building practical skills in cloud engineering, NHS ETL pipelines, Kubernetes security, synthetic data, Git, CI/CD, the Five Safes, and SATRE.',
      },
      {
        heading: 'RTP traineeships & in-post RTP development',
        detail: 'Delivered one-year placements for 3 RTP trainees alongside developing 6 in-post RTPs across partner institutions, supporting onward progression into extended funded SDE roles and industry collaboration.',
      },
      {
        heading: 'Cross-career cohorts & national community links',
        detail: 'Connected students, newly transitioning RTPs, and experienced SDE builders through technical residential cohorts and national forums including UK TRE Leeds, HDR UK Glasgow, and ICIMTH.',
      },
    ],
    artefacts: [
      {
        title: "Master's Student Projects & Case Studies",
        type: 'Student Projects',
        alsoSupports: ['2', '3', '4'],
        description: '8 postgraduate dissertations and 10-week NHS/HEI placements covering hybrid cloud architectures, data lineage pipelines, Kubernetes TRE security (KARECTL), and synthetic healthcare data generation.',
        links: [
          { label: 'Student profiles & case studies', href: 'student-projects/', internal: true },
          { label: 'Project abstracts & videos (Zenodo forthcoming)', forthcoming: true },
        ],
      },
      {
        title: 'RTP Placement Scheme & Trainee Progression',
        type: 'Placements & Progression',
        alsoSupports: ['2', '3', '4'],
        description: 'Dedicated technical placements for 3 RTP trainees alongside 6 in-post RTPs building GPU/hybrid cloud platforms, Kubernetes TREs, and Azure TRE infrastructure across partner sites, leading to onward SDE roles and industry collaboration.',
        links: [
          { label: 'RTP trainee profiles', href: 'rtp-placements/', internal: true },
          { label: 'Technical reports DOI (Zenodo forthcoming)', forthcoming: true },
        ],
      },
      {
        title: 'HDR UK Black Internship Programme Placements',
        type: 'Early-Career Internships',
        alsoSupports: ['4'],
        description: 'Hosted 3 interns through the Health Data Research UK Black Internship Programme, broadening inclusive entry routes and hands-on technical experience in Secure Data Environments.',
        links: [
          { label: 'About the Hub', href: 'project/', internal: true },
        ],
      },
      {
        title: 'National & International Community Engagement (UK TRE Leeds & ICIMTH)',
        type: 'Community & Workshops',
        alsoSupports: ['4'],
        description: 'Shared the Competency Framework and trainee support processes with the UK TRE, DARE UK, and ICIMTH communities, connecting early-career technical talent with established SDE teams and research groups.',
        links: [
          { label: 'About the Hub', href: 'project/', internal: true },
          { label: 'Competency Framework', href: 'cf-overview/', internal: true },
        ],
      },
    ],
  },
  {
    id: 'curriculum',
    code: '2',
    navLabel: 'Curriculum',
    title: 'professionally recognised curriculum aligned with Research Technician Pathways in HEIs',
    lead: 'Establishing an evidence-led, standards-aligned competency model and curriculum mapped to institutional Research Technical Professional pathways.',
    highlights: [
      {
        heading: 'Six-domain SDE RTP Competency Framework',
        detail: 'Published v1.0.0 of the Competency Framework structured across six core domains and explicitly mapped to the Five Safes framework and SATRE v2.0.1 specification.',
      },
      {
        heading: 'Sector, certification & community evidence reviews',
        detail: 'Calibrated curriculum competencies against systematic reviews of UK academic technical job postings (jobs.ac.uk), industry cloud and security certification pathways, and open community consultation.',
      },
      {
        heading: 'Practice-informed curriculum updates',
        detail: 'Integrated real-world tooling, standards, and GPU/benchmarking lab requirements surfaced during student mentoring, RTP placements, and SDE Forge delivery.',
      },
    ],
    artefacts: [
      {
        title: 'SDE RTP Competency Framework (v1.0.0)',
        type: 'Competency Framework',
        alsoSupports: ['1', '3'],
        description: 'Structured competency model spanning Safe Access & Identity, Safe Data Management, Safe Governance & Compliance, Safe Outputs & Disclosure Control, Safe Projects & Operations, and Safe Technology & Engineering.',
        links: [
          { label: 'Framework overview', href: 'cf-overview/', internal: true },
          { label: 'Framework contents', href: 'framework-contents/', internal: true },
          { label: 'GitHub repository', href: 'https://github.com/UoM-Data-Science-Platforms/sde-skills', external: true },
        ],
      },
      {
        title: 'Five Safes & SATRE v2.0.1 Standards Mappings',
        type: 'Standards Mapping',
        alsoSupports: [],
        description: 'Interactive mapping matrices and architectural rationale connecting framework subdomains and competencies to the Five Safes and SATRE capabilities.',
        links: [
          { label: 'Mapping Matrix', href: 'mapping-matrix/', internal: true },
          { label: 'SATRE Mapping', href: 'satre-mapping/', internal: true },
          { label: 'Mapping rationale', href: 'cf-framework-mapping/', internal: true },
        ],
      },
      {
        title: 'HEI Role, Certification & Community Curriculum Reviews',
        type: 'Curriculum Review',
        alsoSupports: ['3'],
        description: 'Reviews of UK HEI technical job requirements (jobs.ac.uk), professional certification pathways, and community recommendations on tools, technology, and standards.',
        links: [
          { label: 'Contributing & review process', href: 'contributing/', internal: true },
        ],
      },
    ],
  },
  {
    id: 'training',
    code: '3',
    navLabel: 'Training',
    title: 'training for SDE RTPs and the wider community',
    lead: 'Delivering hands-on residential training, reusable technical labs, and interactive tooling to help practitioners identify and build SDE skills.',
    highlights: [
      {
        heading: 'SDE Forge technical skills residential',
        detail: 'Developed and delivered plenary and parallel technical training sessions for ~50 residential delegates, mapped across 46 learning outcomes to the SDE RTP Competency Framework.',
      },
      {
        heading: 'Reusable AI infrastructure & benchmarking labs',
        detail: 'Co-developed and delivered practical labs on GPU platforms, benchmarking, and AI infrastructure for health data research across mixed-experience cohorts.',
      },
      {
        heading: 'AI-assisted route from competency to training',
        detail: 'Built an interactive AI Agent Skill interface that guides practitioners from skills self-assessment to targeted training recommendations.',
      },
    ],
    artefacts: [
      {
        title: 'SDE Forge — Technical Skills Residential & Mapped Outcomes',
        type: 'Residential Training',
        alsoSupports: ['1', '2', '4'],
        description: 'Three-day technical skills residential for ~50 delegates featuring expert-led plenary and parallel sessions, slide decks, and 46 competency-mapped learning outcomes.',
        links: [
          { label: 'SDE Forge overview', href: 'retreat/', internal: true },
          { label: '46 learning outcomes', href: 'forge-26-outcomes/', internal: true },
          { label: 'Session slides', href: 'retreat/slides/', internal: true },
        ],
      },
      {
        title: 'SDE Forge: Applying the Competency Framework Workshop',
        type: 'Workshop Materials',
        alsoSupports: ['1', '2', '4'],
        description: 'Practical session plan, slides, and guided exercises teaching current and prospective SDE RTPs how to benchmark their skills and plan career development.',
        links: [
          { label: 'CF exercise guide', href: 'forge-cf-exercise/', internal: true },
          { label: 'Teaching materials (Zenodo forthcoming)', forthcoming: true },
        ],
      },
      {
        title: 'SDE Forge: AI Research Infrastructure & Benchmarking Labs',
        type: 'Hands-on Labs',
        alsoSupports: ['1', '2', '4'],
        description: 'Hands-on GPU and benchmarking lab exercises for health data research infrastructure, co-developed and facilitated with Hub RTP trainees.',
        links: [
          { label: 'Forge curriculum mapping', href: 'retreat/#learning-objectives-outcomes', internal: true },
          { label: 'Lab materials (Zenodo forthcoming)', forthcoming: true },
        ],
      },
      {
        title: 'AI Agent Interface to the Competency Framework',
        type: 'Software & Tooling',
        alsoSupports: [],
        description: 'Custom LLM prompt template, downloadable AI Agent Skill, and evaluation questionnaire helping users translate competency gaps into actionable training plans.',
        links: [
          { label: 'AI Agent Skill', href: 'ai-agent-skill/', internal: true },
          { label: 'Evaluation questionnaire', href: 'research-questionnaire/', internal: true },
        ],
      },
    ],
  },
  {
    id: 'team-research-culture',
    code: '4',
    navLabel: 'Team Research Culture',
    title: 'Team Research culture that recognises technical contributions',
    lead: 'Championing visible authorship, conference participation, and formal credit for the technical professionals who underpin Secure Data Environments.',
    highlights: [
      {
        heading: 'Co-authored conference posters & presentations',
        detail: 'Credited RTP trainees and master’s students as named co-authors and co-presenters on national conference outputs, including HDR UK Glasgow.',
      },
      {
        heading: 'Enabling RTP visibility at national & international forums',
        detail: 'Supported RTPs and trainees to attend, present, and build peer networks at UK TRE Leeds, HDR UK, and ICIMTH workshops.',
      },
      {
        heading: 'Embedded contributor credits & community insight',
        detail: 'Maintained transparent facilitator, author, and open-source repository attribution across Hub deliverables while capturing community perspectives on technical recognition.',
      },
    ],
    artefacts: [
      {
        title: 'HDR UK Glasgow & Early Career Co-Authored Posters and Slides',
        type: 'Conference Outputs',
        alsoSupports: ['1'],
        description: 'Co-authored and co-presented conference posters and talks showcasing technical SDE engineering and the Hub’s student and RTP mentoring approach.',
        links: [
          { label: 'Posters & slides (Zenodo forthcoming)', forthcoming: true },
        ],
      },
      {
        title: 'RTP Participation & Technical Visibility (UK TRE Leeds & ICIMTH)',
        type: 'Event Participation',
        alsoSupports: ['1'],
        description: 'Supported active participation by Hub RTPs at national TRE forums and highlighted the breadth of specialist technical expertise required to build SDEs.',
        links: [
          { label: 'Meet the Team', href: 'meet-the-team/', internal: true },
          { label: 'RTP Placements', href: 'rtp-placements/', internal: true },
        ],
      },
      {
        title: 'Open-Source Contributor, Facilitator & Author Attribution',
        type: 'Contributor Recognition',
        alsoSupports: [],
        description: 'Named contributor history, session facilitator credits, and technical report authorship recognising RTP, student, and partner contributions across Hub outputs.',
        links: [
          { label: 'GitHub contributors', href: 'https://github.com/UoM-Data-Science-Platforms/sde-skills', external: true },
          { label: 'Acknowledgements', href: 'acknowledgements/', internal: true },
        ],
      },
      {
        title: 'Competency Framework Community Survey',
        type: 'Community Survey',
        alsoSupports: ['2'],
        description: 'Community consultation surfacing how SDE technical contributions are understood, valued, and recognised across research organisations.',
        links: [
          { label: 'Competency Framework overview', href: 'cf-overview/', internal: true },
        ],
      },
    ],
  },
];
