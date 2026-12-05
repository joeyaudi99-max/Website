export interface TimelineItem {
  id: string;
  title: string;
  company: string;
  location?: string;
  period: string;
  description: string;
  skills?: string[];
}

export const timelineItems: TimelineItem[] = [
  {
    id: 'clint',
    title: 'Vice-chairman and event coordinator',
    company: 'Club International Tampere (CLINT)',
    location: 'Tampere, Finland',
    period: '12/2023 - 12/2025',
    description: 'We put on 30+ events a year for international students. The biggest nights were around 600 people. I led a crew of about 30 volunteers, talked to the venues, and sponsorships for the year came to €9,000.',
    skills: ['Event Coordination', 'Team Leadership', 'Sponsorship Management', 'Venue Negotiation', 'Budget Management']
  },
  {
    id: 'onepress',
    title: 'Content editor (remote)',
    company: 'Onepress TV',
    period: '07/2024 - 12/2024',
    description: 'I cut 60+ videos a month for YouTube, Instagram, TikTok, Facebook, and LinkedIn. Daily deadlines, and the rest of the team was in other time zones.',
    skills: ['Video Editing', 'Adobe Premiere Pro', 'Content Creation', 'Social Media', 'Remote Work']
  },
  {
    id: 'paidia',
    title: 'Audiovisual technician',
    company: 'Paidia, Tampere University, Nokia Arena',
    location: 'Tampere, Finland',
    period: '12/2022 - 05/2023',
    description: 'AV for the gaming floor in Nokia Arena. 40 PCs on GGLeap, plus consoles and VR. I also made the graphics and video, and helped the people who came in. Around 100 visitors a week.',
    skills: ['Audiovisual Systems', 'Adobe Photoshop', 'Adobe Premiere Pro', 'Technical Support', 'VR Equipment']
  },
  {
    id: 'bachelor',
    title: 'Bachelor\'s degree, Interactive Media and Game Production',
    company: 'Tampere University of Applied Sciences',
    period: '08/2021 - 07/2025',
    description: 'This is where the thesis, the showreel, and most of the 3D work come from. A lot of it was just making the thing and then figuring out why it broke.',
    skills: ['Interactive Media', '3D Modeling', 'Blender', 'Game Production', 'Virtual Production']
  },
  {
    id: 'film-education',
    title: 'Audiovisual arts, film and cinema',
    company: 'Saint Joseph University of Beirut',
    period: '01/2018 - 12/2021',
    description: 'Camera, editing, and the habit of thinking in shots. The marketing work later is still this, just pointed at a brand or a night out.',
    skills: ['Cinematography', 'Film Production', 'Visual Storytelling', 'Adobe After Effects']
  },
  {
    id: 'graalonline',
    title: 'Customer support (remote)',
    company: 'GraalOnline',
    period: '01/2015 - 07/2018',
    description: 'Support for an online game, a few thousand people playing on a given day. I answered players, dealt with the messy reports, and sent the real bugs on to the developers. Early, but it\'s where I learned to write clearly when someone is annoyed.',
    skills: ['Community Management', 'Customer Support', 'Technical Troubleshooting', 'Communication']
  },
  {
    id: 'economic-sciences',
    title: 'Economics',
    company: 'Collège Des Soeurs Du Rosaire, Mountazah',
    period: '01/2003 - 12/2017',
    description: 'Less relevant than the film degree. Useful later, though. Budgets, sponsorship numbers, and not losing the thread of an event plan.',
    skills: ['Budget Management', 'Planning', 'Analytical Skills']
  }
];
