export interface PortfolioItem {
  id: string;
  category: string;
  categories: string; // For multiple categories
  mediaType: 'youtube' | 'video' | 'image' | 'carousel' | 'beforeAfter' | 'multiImage';
  title: string;
  categoryLabel: string;
  description: string;
  tags: string[];
  
  // Media properties
  youtubeId?: string;
  videoSrc?: string;
  posterImage?: string;
  imageSrc?: string;
  lightboxGroup?: string;
  
  // Carousel properties
  carouselImages?: Array<{
    src: string;
    alt: string;
  }>;
  autoRotate?: boolean;
  
  // Before/After properties
  beforeImage?: string;
  afterImage?: string;
  secondaryImages?: Array<{
    src: string;
    alt: string;
  }>;

  // Case Study properties
  caseStudy?: {
    subtitle: string;
    role: string;
    challenge: string;
    solution: string;
    impact: string[];
    tools: string[];
    images: string[];
    thesisLink?: string;
  };
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'nokia-arena-operations',
    category: 'video',
    categories: 'video,graphic-design',
    mediaType: 'carousel',
    autoRotate: true,
    lightboxGroup: 'nokia-arena',
    carouselImages: [
      { src: '/Media/Nokia_Arena_Operations/IMG_1213.jpg', alt: 'Nokia Arena Operations - Gaming space 1' },
      { src: '/Media/Nokia_Arena_Operations/IMG_1214.jpg', alt: 'Nokia Arena Operations - Gaming space 2' },
      { src: '/Media/Nokia_Arena_Operations/Robot.jpg', alt: 'Nokia Arena Operations - Robot/VR station' }
    ],
    title: 'Nokia Arena Operations',
    categoryLabel: 'AV Systems · Customer Experience',
    description: 'AV at Paidia, the gaming floor in Nokia Arena. I kept 40 PCs, the VR kits, and the consoles running, and I made the graphics and videos we posted. A normal week was 100+ people through the door.',
    tags: ['GGLeap', 'Adobe Photoshop', 'Adobe Premiere Pro', 'VR Equipment', 'Technical Support', 'AV Systems'],
    caseStudy: {
      subtitle: 'Paidia, inside Nokia Arena',
      role: 'Audiovisual technician',
      challenge: 'Forty gaming PCs, VR, and consoles, with people in the room all week. The floor had to stay open, and we still needed photos and clips for socials.',
      solution: 'I maintained the machines with GGLeap, kept notes on what the VR kits did when they failed, and cut the graphics and video in Photoshop and Premiere between shifts.',
      impact: [
        '40 PCs, around 99% up, and no major failure while I was there',
        '100+ visitors in a normal week',
        'Promo graphics and video for the space'
      ],
      tools: ['GGLeap', 'Adobe Photoshop', 'Adobe Premiere Pro', 'VR Equipment', 'Technical Support', 'AV Systems'],
      images: [
        '/Media/Nokia_Arena_Operations/IMG_1213.jpg',
        '/Media/Nokia_Arena_Operations/IMG_1214.jpg',
        '/Media/Nokia_Arena_Operations/Robot.jpg'
      ]
    }
  },
  {
    id: 'virtual-production-research',
    category: 'research',
    categories: 'research,renders',
    mediaType: 'beforeAfter',
    beforeImage: '/Media/Thesis/Before_green_screen.jpg',
    afterImage: '/Media/Thesis/After_green_screen.png',
    lightboxGroup: 'virtual-production',
    secondaryImages: [
      { src: '/Media/Thesis/Final_key_without_grading.png', alt: 'Virtual Production - Final Key Without Grading' },
      { src: '/Media/Thesis/Magic_mask.png', alt: 'Virtual Production - Magic Mask Tracking' },
      { src: '/Media/Thesis/Matte view_.png', alt: 'Virtual Production - Matte View' },
      { src: '/Media/Thesis/Post_virtual.jpg', alt: 'Virtual Production - Final Post Result' },
      { src: '/Media/Thesis/Techvis_Setup.png', alt: 'Virtual Production - Techvis Setup in Unreal Engine' },
      { src: '/Media/Thesis/Green_Screen_Setup.png', alt: 'Virtual Production - Green Screen Setup' },
      { src: '/Media/Thesis/Small_Rig_Setup.png', alt: 'Virtual Production - Small Rig Setup' }
    ],
    title: 'Virtual Production Research',
    categoryLabel: 'Research · Virtual Production',
    description: 'My bachelor\'s thesis at TAMK. I wanted to see if a small crew can shoot virtual production with a green screen, an iPhone, Unreal, and DaVinci, instead of a studio budget. It\'s 69 pages, and it\'s in the Finnish university archive.',
    tags: ['Virtual Production', 'Green Screen', 'Compositing', 'Research', 'Thesis Work'],
    caseStudy: {
      subtitle: 'Green screen, on gear a small crew can actually own',
      role: 'Bachelor\'s thesis, Tampere University of Applied Sciences',
      challenge: 'Find out if you can scout, shoot, and comp a virtual production scene without a stage budget.',
      solution: 'I built a test with a green screen, an iPhone tracking through Live Link, and a Blackmagic Pocket Cinema Camera 4K. Unreal 5.5 was the virtual set. DaVinci Resolve did the key, the Magic Mask, and the grade.',
      impact: [
        '69-page thesis, accepted and published (URN:NBN:fi:amk-2025060520810)',
        'It works. The limits are real: wireless lag, lighting, and about 24 hours to render 800 frames'
      ],
      tools: ['Unreal Engine 5.5', 'DaVinci Resolve 20', 'Blackmagic Pocket Cinema Camera 4K', 'iPhone 12 Pro Max', 'LiveLink', 'Meta Quest 2', 'RTX 5080 GPU', 'Green Screen Compositing'],
      images: [
        '/Media/Thesis/Before_green_screen.jpg',
        '/Media/Thesis/After_green_screen.png',
        '/Media/Thesis/Final_key_without_grading.png',
        '/Media/Thesis/Magic_mask.png',
        '/Media/Thesis/Matte view_.png',
        '/Media/Thesis/Post_virtual.jpg',
        '/Media/Thesis/Techvis_Setup.png',
        '/Media/Thesis/Green_Screen_Setup.png',
        '/Media/Thesis/Small_Rig_Setup.png'
      ]
    }
  },
  {
    id: 'ioana-model-photoshoot',
    category: 'photography',
    categories: 'photography',
    mediaType: 'multiImage',
    lightboxGroup: 'ioana-model',
    carouselImages: [
      { src: '/Media/Photography/Ioana_Model/Ioana_1.jpg', alt: 'Ioana Model Photoshoot - Portrait 1' },
      { src: '/Media/Photography/Ioana_Model/Ioana_2.jpg', alt: 'Ioana Model Photoshoot - Portrait 2' },
      { src: '/Media/Photography/Ioana_Model/Ioana_3.jpg', alt: 'Ioana Model Photoshoot - Portrait 3' },
      { src: '/Media/Photography/Ioana_Model/Ioana_4.jpg', alt: 'Ioana Model Photoshoot - Portrait 4' },
      { src: '/Media/Photography/Ioana_Model/Ioana_5.jpg', alt: 'Ioana Model Photoshoot - Portrait 5' }
    ],
    title: 'Ioana Model Photoshoot',
    categoryLabel: 'Photography · Portrait',
    description: 'A portrait session with Ioana. Five setups. I directed the poses and tried to keep the light in the same family, so the photos feel like one shoot.',
    tags: ['Photography', 'Portrait', 'Studio', 'Model Photography', 'Lighting']
  },
  {
    id: 'minecraft-sitsit',
    category: 'graphic-design',
    categories: 'graphic-design,renders',
    mediaType: 'beforeAfter',
    beforeImage: '/Media/Minecraft_Sitsit/MC_SITSIT_INSTA_POST_FINAL_1.jpg',
    afterImage: '/Media/Minecraft_Sitsit/INSTA_POST_MC_SITSIT_BEFORE.jpg',
    lightboxGroup: 'minecraft-sitsit',
    secondaryImages: [
      { src: '/Media/Minecraft_Sitsit/songbook_and_patch.jpg', alt: 'Minecraft Sitsit Songbook and Patch' },
      { src: '/Media/Minecraft_Sitsit/Songbook_screenshot.png', alt: 'Minecraft Sitsit Songbook Screenshot' },
      { src: '/Media/Minecraft_Sitsit/MC_SITSIT_INSTA_POST_FINAL_1.jpg', alt: 'Minecraft Sitsit - Before Version' },
      { src: '/Media/Minecraft_Sitsit/INSTA_POST_MC_SITSIT_BEFORE.jpg', alt: 'Minecraft Sitsit - Final Version' },
      { src: '/Media/Minecraft_Sitsit/MC_SITSIT_INSTA_STORY_FINAL_FIX.jpg', alt: 'Minecraft Sitsit Instagram Story' },
      { src: '/Media/Minecraft_Sitsit/MCSITSIT_patch_2_1.jpg', alt: 'Minecraft Sitsit Patch Design' },
      { src: '/Media/Minecraft_Sitsit/MCsitsit_Teaser.jpg', alt: 'Minecraft Sitsit Teaser' }
    ],
    title: 'Minecraft Sitsit Event Branding',
    categoryLabel: 'Graphic Design · 3D Renders',
    description: 'A 200-person Minecraft sitsit I organized for CLINT. I also designed the posts, the stories, the songbook, and the patch. Tickets were gone in 48 hours.',
    tags: ['Adobe Photoshop', 'Adobe Illustrator', 'Blender', 'Event Branding', 'Social Media Design', '3D Renders'],
    caseStudy: {
      subtitle: 'The event, and the look around it',
      role: 'Organizer and designer, CLINT',
      challenge: '200 people, a small budget, about six weeks, and it had to look like the same event from the Instagram post to the patch.',
      solution: 'I ran the night and designed the set in Photoshop, Illustrator, and Blender. Posts, stories, a songbook, and merch.',
      impact: [
        'Sold out in 48 hours',
        '200 people there, and the night ran clean',
        'Same look on the posts, the book, and the patch'
      ],
      tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Blender', 'Event Management', 'Team Leadership'],
      images: [
        '/Media/Minecraft_Sitsit/MC_SITSIT_INSTA_POST_FINAL_1.jpg',
        '/Media/Minecraft_Sitsit/songbook_and_patch.jpg',
        '/Media/Minecraft_Sitsit/Songbook_screenshot.png',
        '/Media/Minecraft_Sitsit/MCSITSIT_patch_2_1.jpg',
        '/Media/Minecraft_Sitsit/INSTA_POST_MC_SITSIT_BEFORE.jpg',
        '/Media/Minecraft_Sitsit/MC_SITSIT_INSTA_STORY_FINAL_FIX.jpg',
        '/Media/Minecraft_Sitsit/MCsitsit_Teaser.jpg'
      ]
    }
  },
  {
    id: 'clint-cruise',
    category: 'graphic-design',
    categories: 'graphic-design,renders',
    mediaType: 'carousel',
    autoRotate: true,
    lightboxGroup: 'clint-cruise',
    carouselImages: [
      { src: '/Media/CLINT_CRUISE/CLINT_CRUISE_Insta_Final.jpg', alt: 'CLINT CRUISE Instagram Post' },
      { src: '/Media/CLINT_CRUISE/CLINT_CRUISE_patchv2.jpg', alt: 'CLINT CRUISE Patch Design' }
    ],
    title: 'CLINT CRUISE Event Branding',
    categoryLabel: 'Graphic Design · 3D Renders',
    description: 'Branding for CLINT\'s cruise. I designed the Instagram posts and the patch, and that event alone brought in €2,000 of the sponsorship money.',
    tags: ['Adobe Photoshop', 'Adobe Illustrator', 'Blender', 'Event Branding', '3D Renders'],
    caseStudy: {
      subtitle: 'CLINT\'s cruise, and the year around it',
      role: 'Vice-chairman, Club International Tampere',
      challenge: 'The cruise needed its own look, and the club still had a year of events to fund and run. Biggest nights were around 600 people.',
      solution: 'I designed the cruise posts and the patch in Photoshop, Illustrator, and Blender, and I handled the sponsorship conversations and the volunteer crew for the wider calendar. About 30 volunteers.',
      impact: [
        '€9,000 in sponsorships that year, €2,000 of it for the cruise',
        '30+ events',
        'Nights for up to 600 people'
      ],
      tools: ['Event Coordination', 'Sponsorship Negotiation', 'Team Leadership', 'Budget Management', 'Adobe Photoshop', 'Adobe Illustrator', 'Blender'],
      images: [
        '/Media/CLINT_CRUISE/CLINT_CRUISE_Insta_Final.jpg',
        '/Media/CLINT_CRUISE/CLINT_CRUISE_patchv2.jpg'
      ]
    }
  },
  {
    id: 'crossyroad-characters',
    category: 'renders',
    categories: 'renders',
    mediaType: 'carousel',
    autoRotate: true,
    lightboxGroup: 'crossyroad',
    carouselImages: [
      { src: '/Media/CROSSROAD_CHARACTER_1_JOEY.jpg', alt: 'Crossyroad game character - View 1' },
      { src: '/Media/CROSSROAD_CHARACTER_2_JOEY.jpg', alt: 'Crossyroad game character - View 2' },
      { src: '/Media/CROSSROAD_CHARACTER_3_JOEY.jpg', alt: 'Crossyroad game character - View 3' },
      { src: '/Media/chickencrossyjoey.jpg', alt: 'Crossyroad game character - Chicken' }
    ],
    title: 'Crossyroad Character Collection',
    categoryLabel: '3D Character · Game Asset',
    description: 'Low-poly game characters modeled in Blender, matching the Crossy Road aesthetic. I made multiple character variations and views to practice game asset optimization and style matching.',
    tags: ['Blender', 'Character Modeling', 'Game Asset', 'Low Poly']
  },
  {
    id: 'vfx-drone-test',
    category: 'renders',
    categories: 'renders,video',
    mediaType: 'multiImage',
    lightboxGroup: 'vfx-drone',
    carouselImages: [
      { src: '/Media/VFX_Test/Drone_Shot_Before.jpg', alt: 'VFX Test - Original Drone Footage' },
      { src: '/Media/VFX_Test/Point_Cloud_1.jpg', alt: 'VFX Test - 3D Point Cloud Scan 1' },
      { src: '/Media/VFX_Test/Point_Cloud_2.jpg', alt: 'VFX Test - 3D Point Cloud Scan 2' },
      { src: '/Media/VFX_Test/Point_Cloud_3.jpg', alt: 'VFX Test - 3D Point Cloud Scan 3' },
      { src: '/Media/VFX_Test/Final_Result_After.jpg', alt: 'VFX Test - Final Composite with 3D Elements' }
    ],
    title: 'VFX Drone Composite',
    categoryLabel: 'VFX · 3D Integration',
    description: 'A test. I took a drone shot, built a point cloud from it, and put 3D back into the frame so it would sit in the same light.',
    tags: ['VFX', '3D Scanning', 'Compositing', 'Color Grading', 'Drone Footage']
  },
  {
    id: 'chocolate-fondant',
    category: 'video',
    categories: 'video,renders',
    mediaType: 'youtube',
    youtubeId: 'Kumu1b_2Rrk',
    title: 'Chocolate Fondant Tutorial',
    categoryLabel: '3D Animation · Video Editing',
    description: 'A recipe video. I animated the fondant in Blender and cut the edit in Premiere so it would read on a phone.',
    tags: ['3D Animation', 'Adobe Premiere Pro', 'Food Styling']
  },
  {
    id: 'wine-hack',
    category: 'video',
    categories: 'video',
    mediaType: 'video',
    videoSrc: '/Media/Wine_Hack_Subtitles.mp4',
    posterImage: '/Media/Wine_Hack_Subtitles_poster.jpg',
    title: 'Wine Hack Tutorial',
    categoryLabel: 'Video Production · Tutorial',
    description: 'Short tutorial video with quick edits and clear subtitles. Made for social media, so I kept it tight and engaging.',
    tags: ['Video Editing', 'Production', 'Subtitling']
  },
  {
    id: 'martian-hat',
    category: 'renders',
    categories: 'renders,video',
    mediaType: 'video',
    videoSrc: '/Media/Martian_hat_render_ad.mp4',
    posterImage: '/Media/Martian_hat_render_ad_poster.jpg',
    title: 'Martian Hat Render Advertisement',
    categoryLabel: '3D Render · Advertisement',
    description: '3D product visualization with motion graphics for a promo ad. Rendered with realistic materials and animated for social distribution.',
    tags: ['3D Rendering', 'Product Visualization', 'Motion Graphics']
  },
  {
    id: 'post-apocalyptic',
    category: 'renders',
    categories: 'renders',
    mediaType: 'image',
    imageSrc: '/Media/PostApocalyptic_Render.jpg',
    lightboxGroup: 'post-apocalyptic',
    title: 'Post Apocalyptic Environment',
    categoryLabel: '3D Environment · Arnold Renderer',
    description: 'An environment in Maya. The trees were sculpted in VR, and I rendered it in Arnold. School work, but I wanted it to feel like a frame from a film.',
    tags: ['AutoDesk Maya', 'VR', 'Arnold Renderer', 'Composition']
  },
  {
    id: 'photo-manipulation',
    category: 'graphic-design',
    categories: 'graphic-design',
    mediaType: 'image',
    imageSrc: '/Media/JoeyAudi_PhotoManipulation.jpg',
    lightboxGroup: 'photo-manipulation',
    title: 'Photo Manipulation - Space Movie Poster',
    categoryLabel: 'Graphic Design · Photo Manipulation',
    description: 'Course project making a sci-fi movie poster in Photoshop. I combined multiple elements with color grading and lighting effects to build a cohesive space-themed design.',
    tags: ['Adobe Photoshop', 'Photo Manipulation', 'Movie Poster']
  },
  {
    id: 'mountain-environment',
    category: 'renders',
    categories: 'renders',
    mediaType: 'image',
    imageSrc: '/Media/Mountain_4320px.jpg',
    lightboxGroup: 'mountain',
    title: 'Mountain Environment',
    categoryLabel: '3D Environment · Blender',
    description: 'Procedurally generated mountain landscape in Blender using world generation tools. Rendered at 4K with focus on composition and atmospheric perspective. I went with grayscale color grading to keep attention on the forms.',
    tags: ['Blender', 'World Generation', '4K Rendering', 'Composition']
  },
  {
    id: 'goodbye-animation',
    category: 'video',
    categories: 'video,renders',
    mediaType: 'video',
    videoSrc: '/Media/Goodbye_Joey_Audi.mp4',
    posterImage: '/Media/Goodbye_Joey_Audi_poster.jpg',
    title: 'Goodbye - Character Animation',
    categoryLabel: 'Animation · Motion Graphics',
    description: 'A short character piece. The face is from Character Animator. The type and the motion are After Effects.',
    tags: ['After Effects', 'Character Animator', 'Motion Graphics', '2D Animation']
  },
  {
    id: 'army-classic-animation',
    category: 'renders',
    categories: 'renders,video',
    mediaType: 'video',
    videoSrc: '/Media/Army_Classic.mp4',
    posterImage: '/Media/Army_Classic_poster.jpg',
    title: 'Army Classic Character Animation',
    categoryLabel: '3D Animation · Character Rigging',
    description: 'A character run through Mixamo, then cleaned up and shot in Blender.',
    tags: ['Blender', 'Mixamo', 'Character Animation', '3D Animation']
  },
  {
    id: 'animation-showreel',
    category: 'video',
    categories: 'video,renders',
    mediaType: 'video',
    videoSrc: '/Media/Animation_Showreel.mp4',
    posterImage: '/Media/Animation_Showreel_poster.jpg',
    title: 'Animation Showreel 2023',
    categoryLabel: 'Showreel · 3D & Motion Graphics',
    description: 'My 2023 showreel from TAMK. Character animation, motion graphics, and a few VFX shots, cut together.',
    tags: ['Showreel', '3D Animation', 'Motion Graphics', 'VFX', 'Academic Work']
  }
];

export const featuredPortfolioIds = [
  'nokia-arena-operations',
  'ioana-model-photoshoot',
  'virtual-production-research',
  'minecraft-sitsit'
];

export const portfolioFilters = [
  { value: 'all', label: 'All' },
  { value: 'video', label: 'Video' },
  { value: 'graphic-design', label: 'Graphic Design' },
  { value: 'renders', label: '3D Renders' },
  { value: 'research', label: 'Research' },
  { value: 'photography', label: 'Photography' }
];
