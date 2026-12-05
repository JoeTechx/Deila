export interface TeamBioSection {
  title: string
  paragraphs: string[]
}

export interface TeamMember {
  slug: string
  name: string
  role: string
  badge: string
  photo: string
  photoPosition?: 'object-top' | 'object-center'
  shortSummary: string
  tags: string[]
  quote?: string
  highlights: string[]
  sections: TeamBioSection[]
}

/**
 * Central source of truth for DEILA's team members.
 * Add, edit, or reorder entries here — the homepage teaser, /team spotlight,
 * and /team/[slug] profile pages all read from this array automatically.
 */
export const teamMembers: TeamMember[] = [
  {
    slug: 'joseph-amuda',
    name: 'Joseph Amuda',
    role: 'Banker & Technology Professional',
    badge: 'Leadership & Technology',
    photo: '/team/joseph-amuda.jpg',
    photoPosition: 'object-top',
    shortSummary:
      'Multidisciplinary professional spanning banking, engineering, IT, and project coordination, passionate about innovation and youth development.',
    tags: ['Banking & IT', 'Project Coordination', 'Leadership Development', 'Youth Innovation'],
    highlights: [
      'B.Tech — Federal University of Technology, Minna',
      'M.Sc. (In View) — Bayero University Kano',
      'President — Dasayo Entrepreneurs and Intelligence Leadership Institute',
      'Programme Coordinator — The Shift Conference',
      'Team Lead — PEL Conference',
    ],
    sections: [
      {
        title: 'Multidisciplinary Foundation',
        paragraphs: [
          "Joseph Amuda is a Banker and Technology Professional with a multidisciplinary background spanning banking, engineering, information technology, and project coordination. He holds a Bachelor's degree from the Federal University of Technology, Minna, and is currently pursuing a Master's degree at Bayero University Kano.",
        ],
      },
      {
        title: 'Leadership & Community Initiatives',
        paragraphs: [
          'With experience in relationship management, technical support, digital tools, project management, and leadership development, Joseph has contributed to various professional and community initiatives, including serving as Programme Coordinator for The Shift Conference, President of Dasayo Entrepreneurs and Intelligence Leadership Institute, and Team Lead at PEL Conference. He is passionate about innovation, youth development, and leveraging technology to solve real-world challenges.',
        ],
      },
      {
        title: 'Vision & Commitment',
        paragraphs: [
          'Joseph is committed to fostering collaboration, knowledge sharing, and sustainable development through research, professional engagement, and leadership.',
        ],
      },
    ],
  },
  {
    slug: 'ariyoosu-atolagbe',
    name: 'Ariyoosu Oluwafemi Atolagbe',
    role: 'Economist & Educationist · M&E Lead',
    badge: 'Monitoring & Evaluation',
    photo: '/team/ariyoosu-atolagbe.jpg',
    photoPosition: 'object-top',
    shortSummary:
      'Economist and educationist with over a decade of teaching experience, leading Monitoring & Evaluation at DEILA to drive measurable, lasting impact.',
    tags: ['Monitoring & Evaluation', 'Economics & Business', 'Youth Advocacy', 'Education'],
    quote:
      'When you train up a child, you train up a generation, and when you train up a generation, you train a nation.',
    highlights: [
      'Lead, Monitoring & Evaluation — DEILA',
      'B.Sc. Economics — University of Ilorin',
      'M.Sc. Economics — University of Ibadan',
      'Economics & Business Educator & Form Tutor — Edgewood College, Lagos',
      'Former Lecturer — Ekiti State University (Kwara COED Affiliate)',
    ],
    sections: [
      {
        title: 'Academic & Teaching Background',
        paragraphs: [
          'Ariyoosu Oluwafemi Atolagbe is an economist and an educationist with over a decade of experience in the education industry. He currently teaches Economics and Business at Edgewood College, Lagos, where he is also a Form Tutor. He holds a B.Sc. (University of Ilorin) and an M.Sc. (University of Ibadan) in Economics, and has taught at Ekiti State University (Kwara COED affiliate) and Citadel of Knowledge International College, Ilorin.',
        ],
      },
      {
        title: "Mentorship & Children's Advocacy",
        paragraphs: [
          "As a youth enthusiast and children's advocate, he has a deep passion for ensuring that no child's potential is wasted because of circumstance. In the classroom, he goes beyond the curriculum to mentor young people, helping them see Economics and Business as practical tools for building their future and their communities.",
          'He is committed to training street children in education, practical skills and entrepreneurship, convinced that when you train up a child, you train up a generation, and when you train up a generation, you train a nation.',
        ],
      },
      {
        title: 'Impact at DEILA',
        paragraphs: [
          'At the Dasayo Entrepreneurship Innovation Leadership Academy (DEILA), he is part of the leadership team and leads monitoring and evaluation, ensuring that every programme is measured and delivers real, lasting impact.',
        ],
      },
    ],
  },
  {
    slug: 'ebenezer-oriade',
    name: 'Ebenezer Oriade',
    role: 'Business Builder & Operations Executive · Vice President',
    badge: 'Vice President · DEILA',
    photo: '/team/ebenezer-oriade.jpg',
    photoPosition: 'object-top',
    shortSummary:
      'Operations executive and Vice President of DEILA whose work sits at the intersection of vision and execution across startups, real estate, and leadership.',
    tags: ['Vice President (DEILA)', 'Operations Strategy', 'Systems Discipline', 'Executive Coaching'],
    highlights: [
      'Vice President — DEILA',
      "M.Sc. Strategic Leadership (In View) — Covenant University",
      'Former Head of Operations (~10 Cross-Functional Teams)',
      'Lead — SIMA Digital Marketing Agency',
      'Founding Partner — Real Estate Venture',
    ],
    sections: [
      {
        title: 'Intersection of Vision & Execution',
        paragraphs: [
          'Ebenezer Oriade is a business builder, operations executive, and strategic leadership professional whose work sits at the intersection of vision and execution. Driven by a commitment to adding intentional value to individuals and organizations, he bridges the gap between ambitious ideas and measurable, sustainable progress.',
        ],
      },
      {
        title: 'Operations & Venture Leadership',
        paragraphs: [
          'Owing to his strong background in Engineering, Ebenezer leverages a strong foundation in analytical thinking, creative problem-solving, and systems discipline. He has served as Head of Operations in a fast-paced tech startup environment, leading coordination and execution across approximately ten cross-functional teams. Beyond startup operations, he is co-building a real estate venture as a Founding Partner, leads the digital marketing agency SIMA to help quality businesses thrive, and serves as Vice President of the Dasayo Entrepreneurship, Innovation and Leadership Academy (DEILA).',
        ],
      },
      {
        title: 'Strategic Focus & Long-Term Vision',
        paragraphs: [
          "Currently pursuing a Master's programme in Strategic Leadership at Covenant University, Ebenezer is deeply focused on organizational effectiveness and human capacity development. Looking ahead, his long-term vision centers on building sustainable, recurring-revenue enterprises, establishing an executive coaching and leadership training practice, and authoring books on leadership and business growth.",
        ],
      },
    ],
  },
  {
    slug: 'ruth-odeyemi',
    name: 'Ruth Ibukunoluwa Odeyemi',
    role: 'Biochemist & Social Impact Advocate',
    badge: 'Quality & Social Impact',
    photo: '/team/ruth-odeyemi.jpg',
    photoPosition: 'object-top',
    shortSummary:
      'Biochemist, Quality Control Officer, and Creative Director of Peculiar Treasure Initiative advancing purpose discovery, health awareness, and capacity building.',
    tags: ['Quality Control', 'Biochemistry Research', 'Social Impact', 'Capacity Development'],
    highlights: [
      'B.Sc. Biochemistry',
      'Quality Control Officer — Krishat Pharma Industries Limited',
      'Creative Director — Peculiar Treasure Initiative (PTI)',
      'Former Assistant General Coordinator — Deeper Life Campus Fellowship',
      'Nigerian Red Cross Leadership (NYSC)',
    ],
    sections: [
      {
        title: 'Scientific & Research Focus',
        paragraphs: [
          "Ruth Ibukunoluwa Odeyemi is a Biochemist, Quality Control professional and social impact advocate. She holds a Bachelor's degree in Biochemistry and currently works as a Quality Control Officer at Krishat Pharma Industries Limited.",
          'Ruth has research interests in drug discovery and reproductive biology. She is passionate about purposeful living, human capacity development and service to humanity. She believes that knowledge, when translated into meaningful action, can improve lives and transform communities.',
        ],
      },
      {
        title: 'Peculiar Treasure Initiative (PTI)',
        paragraphs: [
          'She is the Creative Director of Peculiar Treasure Initiative (PTI), an initiative dedicated to purpose discovery, education, personal development and equipping individuals with essential first aid skills. Through its physical outreaches and online campaigns, the initiative has impacted numerous lives and continues to create meaningful opportunities for learning and empowerment.',
        ],
      },
      {
        title: 'Leadership & Service',
        paragraphs: [
          'Her leadership experience spans academic, faith-based and community engagements. She has served as an Academic Director, Assistant General Coordinator of Deeper Life Campus Fellowship, and held leadership positions within the Nigerian Red Cross group during her national youth service.',
        ],
      },
    ],
  },
]

export function getTeamMemberBySlug(slug?: string): TeamMember | undefined {
  if (!slug) return undefined
  return teamMembers.find((member) => member.slug === slug)
}
