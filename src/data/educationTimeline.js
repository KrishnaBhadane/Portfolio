// Add, reorder, or edit academic milestones here.
// Supported status values: 'completed' | 'in-progress' | 'upcoming'
// Supported icon keys: 'graduation-cap' | 'school' | 'book-open' | 'award' | 'code'

export const educationTimeline = [
  {
    id: '10th',
    step: '01',
    stage: 'SSC Board',
    title: '10th Standard',
    degree: 'Secondary Education',
    institution: 'New English School, Sakri — 424304',
    shortInstitution: 'New English School, Sakri',
    marks: '90.20%',
    status: 'completed',
    icon: 'graduation-cap',
  },
  {
    id: '12th',
    step: '02',
    stage: 'HSC Board',
    title: '12th Standard',
    degree: 'Higher Secondary Education',
    institution: 'New English School, Sakri — 424304',
    shortInstitution: 'New English School, Sakri',
    marks: '73.50%',
    status: 'completed',
    icon: 'school',
  },
  {
    id: 'first-year',
    step: '03',
    stage: 'B.Tech • Year 1',
    title: 'First Year — B.Tech IT',
    degree: 'Bachelor of Technology',
    institution: 'R. C. Patel Institute of Technology, Shirpur — 425405',
    shortInstitution: 'RCPIT, Shirpur',
    marks: 'CGPA 7.50',
    semesters: [
      { label: 'Sem 1 • 7.85', done: true },
      { label: 'Sem 2 • 7.23', done: true },
    ],
    status: 'completed',
    icon: 'book-open',
  },
  {
    id: 'second-year',
    step: '04',
    stage: 'B.Tech • Year 2',
    title: 'Second Year — B.Tech IT',
    degree: 'Bachelor of Technology',
    institution: 'R. C. Patel Institute of Technology, Shirpur — 425405',
    shortInstitution: 'RCPIT, Shirpur',
    marks: 'Sem 1 Ongoing',
    semesters: [{ label: 'Sem 1 • Ongoing', done: false }],
    status: 'in-progress',
    icon: 'award',
  },
]
