/* ==========================================================================
   SITE CONTENT — edit the website text here.

   Rules:
   - Keep every text inside quotes: "like this".
   - Keep the commas between items, as in the existing examples.
   - After editing on GitHub, press "Commit changes". The site updates in 1–2 minutes.
   ========================================================================== */

window.SITE = {
  /* ------------------------------------------------------------------ */
  /* Personal details                                                     */
  /* ------------------------------------------------------------------ */
  person: {
    name: "Supakorn Poonperm",
    position: "Department Store Manager",
    company: "Central Department Store — EastVille",
    areas: ["Retail Management", "Operations", "People & Process Improvement"],
    location: "Bangkok, Thailand",
    email: "supakorn.poonperm.sp@gmail.com",
    phone: "+66 95 793 0019",
    phoneLink: "+66957930019",
    linkedin: "" // optional: full LinkedIn URL
  },

  /* CV: the file name of a PDF uploaded to the repository,
     OR a Google Drive share link ("Anyone with the link" can view).
     Leave "" to hide the Download CV buttons. */
  cv: {
    url: "https://drive.google.com/file/d/1Qa1eSKp8P8QGy8LbPnNhW7gBaylpS1Fy/view?usp=sharing"
  },

  /* Profile photo: a file name uploaded to the repository (e.g. "profile.jpg"),
     OR a Google Drive share link. If there is no photo, an "SP" monogram is shown. */
  home: {
    photo: "https://drive.google.com/file/d/1gjGRSnQiDSRkSfSaPOvIt9eNEsNwfSRl/view?usp=sharing",
    photoAlt: "Portrait of Supakorn Poonperm"
  },

  /* ------------------------------------------------------------------ */
  /* About                                                                */
  /* ------------------------------------------------------------------ */
  about: {
    paragraphs: [
      "I currently work as a Department Store Manager at Central Department Store, EastVille, where I joined through the Operations Management Trainee (OMT) programme in July 2025.",
      "My responsibilities include daily store operations, team management, workforce planning, sales performance and customer service standards. I also work with different departments and teams on service development and operational improvement.",
      "I enjoy finding practical ways to simplify work, improve existing processes and help teams work more effectively."
    ],
    facts: [
      { label: "Current role", value: "Department Store Manager, Central EastVille" },
      { label: "Since", value: "July 2025 (OMT Programme)" },
      { label: "Department scope", value: "42 brands · 51 employees" },
      { label: "KIS Beauty", value: "120+ brands · 200 m² store" },
      { label: "Service Team", value: "One of eight members" },
      { label: "Languages", value: "Thai · French · English" }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* Management Approach                                                  */
  /* ------------------------------------------------------------------ */
  approach: [
    { title: "Listen before making changes.", text: "Understand how people work and why existing processes are used before introducing changes." },
    { title: "Understand the problem first.", text: "Identify the cause of an issue rather than focusing only on its symptoms." },
    { title: "Keep processes simple.", text: "Reduce unnecessary steps and make daily work easier for employees." },
    { title: "Make decisions based on results.", text: "Be open to different approaches and adjust decisions when the results support a better solution." },
    { title: "Maintain what works.", text: "Improvement does not always require change. Successful practices should be maintained and shared with other teams where appropriate." }
  ],

  /* ------------------------------------------------------------------ */
  /* Experience (newest first)                                            */
  /* style: "tags" (chips), "list" (bullets), "text" (paragraph),         */
  /*        "highlight" (coloured panel with facts)                       */
  /* ------------------------------------------------------------------ */
  experience: [
    {
      company: "Central Department Store — Central EastVille",
      role: "Department Store Manager",
      programme: "Operations Management Trainee Programme",
      period: "July 2025 – Present",
      groups: [
        {
          heading: "Assigned Departments",
          style: "tags",
          items: ["Women's Apparel", "Women's Lingerie", "Sanrio", "Automotive Accessories"]
        },
        {
          heading: "Management Scope",
          style: "text",
          text: "42 brands and 51 employees prior to the addition of KIS Beauty."
        },
        {
          heading: "KIS Beauty — from 1 October 2026",
          style: "highlight",
          text: "Assigned to KIS Beauty on 1 October 2026 to prepare and open the relocated store, which opened on 30 October 2026.",
          facts: [
            { value: "120+", label: "Brands" },
            { value: "200 m²", label: "Store size" },
            { value: "3×", label: "Larger than the previous store" },
            { value: "4×", label: "Sales compared with the previous store" }
          ]
        },
        {
          heading: "Responsibilities",
          style: "list",
          items: [
            "Retail Operations",
            "People Management",
            "Workforce Planning",
            "Sales Performance Monitoring",
            "Merchandising Coordination",
            "Customer Service Standards",
            "Process Improvement",
            "Cross-functional Coordination"
          ]
        },
        {
          heading: "Additional Responsibility",
          style: "text",
          text: "Member of an eight-member Service Team supporting service development initiatives and coordination across branches."
        }
      ]
    },
    {
      company: "TEFANESO (THAILAND) CO., LTD.",
      role: "Head of Customer Service",
      programme: "",
      period: "April 2023 – December 2024",
      groups: [
        {
          heading: "",
          style: "text",
          text: "Led customer service operations for visa services supporting Thai and European clients. Managed customer cases, documentation coordination and communication throughout the visa application process, primarily supporting French–Thai clients."
        }
      ]
    }
  ],

  /* ------------------------------------------------------------------ */
  /* Projects                                                             */
  /* --------------------------------------------------------------------
     id        : used in the link (?project=...). Do not change once shared.
     status    : text on the badge — update at any time.
     stage     : badge colour — "completed", "active" or "planned".
     highlight : one key figure shown on the project card (optional).
     facts     : key figures at the top of the detail page (optional).
     meta      : dates and other facts on the detail page.
     sections  : detail content. Each has a heading and "text" or "items".
     flow      : a simple step diagram (optional).
     ------------------------------------------------------------------ */
  projects: [
    {
      id: "duty-on-floor",
      number: "01",
      name: "Duty on Floor",
      category: "Service Development & Digital Operations",
      status: "Pilot Completed / Wider Rollout Planned",
      stage: "active",
      summary: "Improving an existing operational inspection process and developing a web-based inspection solution, piloted at Central EastVille.",
      highlight: { value: "15 days", label: "Pilot at Central EastVille, Nov 2026" },
      facts: [],
      meta: [
        { label: "Pilot", value: "15 days, November 2026 — Central EastVille" },
        { label: "Wider rollout", value: "Planned for January 2027" }
      ],
      sections: [
        { heading: "Background", text: "Duty on Floor is an existing operational inspection process used to monitor service and operational standards across department store branches." },
        { heading: "My Role", text: "As a member of the Service Team, I was responsible for contributing to the improvement of the inspection process and making it more structured and easier to monitor." },
        { heading: "Development", items: [
          "Contributed to process improvements over approximately six months.",
          "Supported the development of the inspection workflow used across Central and Robinson Department Store branches.",
          "Developed a web-based inspection solution.",
          "Piloted the application at Central EastVille for 15 days in November 2026."
        ] },
        { heading: "Current Progress", text: "The pilot showed positive initial operational results. A wider rollout of the new digital workflow is planned for January 2027." },
        { heading: "Business Benefits", items: [
          "Reduced manual administrative work.",
          "Improved performance monitoring.",
          "Improved inspection follow-up.",
          "More structured operational processes."
        ] }
      ],
      flow: {
        title: "Project timeline",
        steps: [
          { title: "Process improvement", text: "Approximately six months" },
          { title: "Web-based solution", text: "Inspection workflow developed" },
          { title: "Pilot", text: "15 days, November 2026" },
          { title: "Wider rollout", text: "Planned, January 2027" }
        ]
      }
    },
    {
      id: "kis-beauty-eastville",
      number: "02",
      name: "KIS Beauty EastVille — Store Relocation & Opening",
      category: "Retail Operations & Project Coordination",
      status: "Completed",
      stage: "completed",
      summary: "Prepared and opened the relocated KIS Beauty store: three times larger, 200 m² and more than 120 brands.",
      highlight: { value: "4×", label: "Sales compared with the previous store" },
      facts: [
        { value: "4×", label: "Sales compared with the previous store" },
        { value: "3×", label: "Larger than the previous store" },
        { value: "200 m²", label: "New store size" },
        { value: "120+", label: "Brands" }
      ],
      meta: [
        { label: "Assigned", value: "1 October 2026" },
        { label: "Opening date", value: "30 October 2026" }
      ],
      sections: [
        { heading: "Background", text: "KIS Beauty at Central EastVille relocated to a new store three times larger than the previous one. The new store is 200 m² and carries more than 120 brands. I was assigned to KIS Beauty on 1 October 2026 to prepare the store for its opening on 30 October 2026." },
        { heading: "My Responsibilities", items: [
          "Store preparation and operational readiness.",
          "Workforce planning and staff allocation.",
          "Merchandise preparation.",
          "Coordination with internal teams and brand representatives.",
          "Opening-day operations."
        ] },
        { heading: "Results", items: [
          "The new store opened on 30 October 2026.",
          "Sales have increased to four times the level of the previous store."
        ] }
      ],
      flow: {
        title: "From assignment to opening",
        steps: [
          { title: "Assigned", text: "1 October 2026" },
          { title: "Preparation", text: "Staffing, merchandise and brand coordination" },
          { title: "Opening", text: "30 October 2026" },
          { title: "Operation", text: "Sales at 4× the previous store" }
        ]
      }
    },
    {
      id: "workforce-scheduling",
      number: "03",
      name: "Workforce Scheduling System",
      category: "Workforce Management & Process Improvement",
      status: "In Use — Own Area of Responsibility",
      stage: "active",
      summary: "Replacing manual availability collection with a Google Forms and Sheets workflow, later developed into a web-based scheduling system.",
      highlight: null,
      facts: [],
      meta: [],
      sections: [
        { heading: "Background", text: "Employee availability and scheduling previously required manual data collection and administrative follow-up." },
        { heading: "Approach", items: [
          "Redesigned the original workflow using Google Forms and Google Sheets.",
          "Introduced the improved workflow to other teams within the branch.",
          "Further developed a dedicated web-based scheduling system."
        ] },
        { heading: "Results", items: [
          "The Google Forms and Google Sheets workflow was adopted by other teams within the branch.",
          "The newer web-based scheduling system is currently used within my own area of responsibility."
        ] },
        { heading: "Business Benefits", items: [
          "Reduced manual data collection.",
          "Simplified scheduling.",
          "Improved accessibility of scheduling information."
        ] }
      ],
      flow: {
        title: "How the workflow developed",
        steps: [
          { title: "Before", text: "Manual data collection and follow-up" },
          { title: "Google Forms & Sheets", text: "Adopted by other teams in the branch" },
          { title: "Web-based system", text: "In use in my own area" }
        ]
      }
    },
    {
      id: "service-development",
      number: "04",
      name: "Service Development",
      category: "People Management & Customer Service",
      status: "Ongoing",
      stage: "active",
      summary: "Working as part of an eight-member Service Team on service assessment, training and the follow-up of service standards across branches.",
      highlight: { value: "1 of 8", label: "Service Team members" },
      facts: [],
      meta: [],
      sections: [
        { heading: "Background", text: "Selected as a member of an eight-member Service Team supporting service development across branches." },
        { heading: "My Responsibilities", items: [
          "Service assessment coordination.",
          "Employee training and development.",
          "Service improvement activities.",
          "Employee engagement initiatives.",
          "Cross-functional coordination."
        ] },
        { heading: "Results", items: [
          "Improved Mystery Shopper performance.",
          "Improved monitoring and follow-up of service standards."
        ] }
      ],
      flow: {
        title: "Areas of work",
        steps: [
          { title: "Assess", text: "Service assessment coordination" },
          { title: "Train", text: "Employee training and development" },
          { title: "Improve", text: "Service improvement activities" },
          { title: "Follow up", text: "Monitoring of service standards" }
        ]
      }
    },
    {
      id: "beauty-workshop-registration",
      number: "05",
      name: "Beauty Workshop Registration System",
      category: "Customer Experience & Digital Solutions",
      status: "Registration System Operational",
      stage: "planned",
      summary: "An online registration solution for beauty workshop activities at Central EastVille. The workshop is scheduled for December 2026.",
      highlight: { value: "Dec 2026", label: "Workshop scheduled" },
      facts: [],
      meta: [
        { label: "Workshop", value: "Scheduled for December 2026" }
      ],
      sections: [
        { heading: "Background", text: "Developed an online registration solution to support beauty workshop activities at Central EastVille." },
        { heading: "System Features", items: [
          "Online customer registration.",
          "Session selection.",
          "Automated confirmation.",
          "Registration management.",
          "Administrative monitoring."
        ] },
        { heading: "Current Progress", text: "The registration system is operational. The workshop is scheduled for December 2026." }
      ],
      flow: {
        title: "Customer registration flow",
        steps: [
          { title: "Register online", text: "Customer registration form" },
          { title: "Choose a session", text: "Session selection" },
          { title: "Confirmation", text: "Sent automatically" },
          { title: "Management", text: "Registration management and monitoring" }
        ]
      }
    }
  ],

  /* ------------------------------------------------------------------ */
  /* Education                                                            */
  /* ------------------------------------------------------------------ */
  education: [
    {
      school: "Bangkok University",
      location: "Thailand",
      degree: "Bachelor of Business Administration in Management",
      period: "August 2019 – December 2022",
      details: ["First-Class Honours", "GPA: 3.88/4.00"]
    },
    {
      school: "Lycée Hôtelier Guillaume Tirel",
      location: "Paris, France",
      degree: "Baccalauréat Professionnel (Bac Pro) in Culinary Arts",
      period: "September 2016 – July 2019",
      details: ["Average Grade: 14.08/20"]
    }
  ],

  /* ------------------------------------------------------------------ */
  /* Skills                                                               */
  /* ------------------------------------------------------------------ */
  skills: {
    management: [
      "Retail Operations",
      "People Management",
      "Sales Performance Monitoring",
      "Workforce Planning",
      "Service Development",
      "Merchandising Coordination",
      "Process Improvement",
      "Project Coordination",
      "Cross-functional Collaboration",
      "Problem Solving"
    ],
    tools: [
      "Microsoft Excel",
      "Microsoft PowerPoint",
      "Microsoft Word",
      "Google Docs",
      "Google Sheets",
      "Google Forms",
      "Google Apps Script",
      "Adobe Illustrator",
      "ChatGPT"
    ],
    languages: [
      { name: "Thai", level: "Native" },
      { name: "French", level: "Advanced" },
      { name: "English", level: "Intermediate" }
    ]
  }
};
