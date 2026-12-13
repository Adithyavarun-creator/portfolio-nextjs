export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  description: string;
  overview: string;
  technologies: string[];
  gradient: string;
  responsibilities: string[];
  challenges: {
    title: string;
    description: string;
    solution: string;
  }[];
  image: {
    src: string;
    alt: string;
    caption: string;
  };
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "vividly-saas",
    title: "Vividly SaaS",
    category: "SaaS Image Editing Application",

    description:
      "A web-based image editing platform developed for a startup company, enabling users to upload, preview and crop images through an intuitive interface.",

    overview:
      "Vividly is a SaaS-based image editing application developed for a startup company. Built using React.js and CSS, the platform focuses on providing a simple and user-friendly image editing experience. Users can upload images, preview them and crop them using third-party npm packages. The current implementation covers the core image upload and cropping workflow, while subscription and payment features are planned for a future phase.",

    technologies: [
      "React.js",
      "JavaScript",
      "CSS",
      "Framer Motion",
      "NPM Packages",
    ],

    gradient: "from-purple-500/20 to-violet-900/10",

    responsibilities: [
      "Developed a responsive user interface using React.js and CSS.",
      "Implemented image upload functionality to allow users to select and preview images.",
      "Integrated third-party npm packages to support image cropping functionality.",
      "Created an interactive image editing workflow for a smooth user experience.",
      "Used Framer Motion to add animations and improve interface interactions.",
      "Structured the application components to support future feature enhancements.",
    ],

    challenges: [
      {
        title: "Image upload and preview",
        description:
          "Providing users with a straightforward way to upload images and preview them before editing.",

        solution:
          "Implemented an image upload workflow in React that allows users to select and preview images within the application.",
      },
      {
        title: "Image cropping functionality",
        description:
          "Integrating image cropping capabilities while maintaining an intuitive editing experience.",

        solution:
          "Used third-party npm packages to implement image cropping and simplify the editing workflow.",
      },
      {
        title: "User interface and interactions",
        description:
          "Creating a visually appealing and responsive interface for an image editing platform.",

        solution:
          "Developed reusable React components, styled the interface with CSS and incorporated Framer Motion animations.",
      },
      {
        title: "Future subscription integration",
        description:
          "Preparing the application for a subscription-based business model.",

        solution:
          "Kept the current implementation focused on the image upload and cropping experience, with subscription and payment functionality planned for a future development phase.",
      },
    ],

    image: {
      src: "/images/vividly.JPG",
      alt: "Vividly SaaS image editing application",
      caption: "Vividly image upload and editing interface",
    },

    liveUrl: "https://vividly-new.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/vividly-new",
  },

  {
    number: "02",
    slug: "imaginify-ai",
    title: "Imaginify AI",
    category: "AI SaaS Application",

    description:
      "An AI-powered image editing platform that allows users to transform images through background removal, object recoloring, image restoration and generative image editing.",

    overview:
      "Imaginify AI is a SaaS application built with Next.js that provides users with AI-powered image editing capabilities. Users can modify images, remove backgrounds, recolor objects, generate image fills and restore existing images. The application uses PostgreSQL with Prisma ORM for structured data management, while authentication and subscription-based payments support the user account system.",

    technologies: [
      "Next.js 14",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma ORM",
      "Clerk",
      "Stripe",
      "Cloudinary",
    ],

    gradient: "from-purple-500/20 to-violet-900/10",

    responsibilities: [
      "Developed a responsive SaaS application using Next.js, React and Tailwind CSS.",
      "Implemented AI-powered image editing features, including background removal, object recoloring, generative fills and image restoration.",
      "Integrated Clerk authentication to manage user registration, login and account access.",
      "Designed database models and managed application data using PostgreSQL and Prisma ORM.",
      "Integrated Stripe webhooks to handle subscription payments and payment-related updates.",
      "Implemented a credit-based usage system that provides initial editing credits and supports additional usage through paid subscriptions.",
      "Integrated image-processing services and APIs to support image transformation features.",
    ],

    challenges: [
      {
        title: "AI-powered image processing",
        description:
          "Providing multiple image editing capabilities, such as background removal, object recoloring, generative fills and restoration, within one application.",

        solution:
          "Integrated image-processing APIs and developed application workflows to make different editing operations accessible through a unified interface.",
      },
      {
        title: "Subscription and payment management",
        description:
          "Managing subscription payments and ensuring that payment events are correctly reflected in user accounts.",

        solution:
          "Integrated Stripe webhooks to process payment events and update subscription-related information.",
      },
      {
        title: "Credit-based usage management",
        description:
          "Controlling the number of image editing operations available to users based on their remaining credits and subscription status.",

        solution:
          "Implemented a credit-based usage workflow with initial credits and additional usage access through paid subscriptions.",
      },
      {
        title: "User and database management",
        description:
          "Managing user accounts, editing activity and subscription-related records in a structured database.",

        solution:
          "Used PostgreSQL with Prisma ORM to manage application data and maintain structured database operations.",
      },
    ],

    image: {
      src: "/images/imaginify.JPG",
      alt: "Imaginify AI image editing application",
      caption: "Imaginify AI image editing dashboard",
    },

    liveUrl: "https://ai-saas-next14.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/ai-saas-next14",
  },

  {
    number: "03",
    slug: "lodgeme",
    title: "Lodgeme",
    category: "Travel Booking Web Application",

    description:
      "A travel booking platform that allows users to explore accommodation options, search for properties, check availability, make reservations and manage their bookings.",

    overview:
      "Lodgeme is a travel accommodation booking application developed for a Paris-based travel agency. The platform enables users to discover houses, apartments, lodges and hotels, check booking availability and reserve accommodation. It includes user registration, login, email and mobile verification, booking date validation, Stripe payment integration, order history and live chat support through Crisp. The application uses React.js for the frontend, Node.js for the backend and MongoDB for data management. The deployed version uses sample accommodation listings and demonstration content.",

    technologies: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "CSS",
      "Stripe",
      "Crisp Chat",
      "Render",
      "Vercel",
    ],

    gradient: "from-purple-500/20 to-violet-900/10",

    responsibilities: [
      "Developed the frontend using React.js and CSS to create a responsive accommodation booking interface.",
      "Implemented user registration and login functionality with email and mobile verification.",
      "Developed property search and filtering functionality to help users explore available accommodation.",
      "Implemented booking date validation to check availability between selected check-in and check-out dates.",
      "Integrated Stripe to support online payment processing for accommodation bookings.",
      "Developed booking management functionality to display reservations and order history.",
      "Integrated Crisp chat support to allow users to communicate through the application.",
      "Worked with Node.js and MongoDB to support backend functionality and application data management.",
      "Deployed the frontend using Vercel and the backend using Render.",
    ],

    challenges: [
      {
        title: "User authentication and verification",
        description:
          "Providing a secure registration and login experience with email and mobile verification.",

        solution:
          "Implemented user authentication workflows with email and mobile verification to support account registration and access.",
      },
      {
        title: "Accommodation availability and booking",
        description:
          "Validating selected check-in and check-out dates to help prevent bookings for unavailable accommodation.",

        solution:
          "Implemented booking date validation and availability checks as part of the reservation workflow.",
      },
      {
        title: "Online payment integration",
        description:
          "Supporting online payments as part of the accommodation reservation process.",

        solution:
          "Integrated Stripe payment functionality to handle the payment process during booking.",
      },
      {
        title: "Booking and order management",
        description:
          "Allowing users to review their reservations and access previously booked accommodation.",

        solution:
          "Developed an order history section that displays users' booking information and reservation details.",
      },
      {
        title: "Backend deployment",
        description:
          "Deploying the Node.js backend within the constraints of a free-tier hosting environment.",

        solution:
          "Deployed the backend on Render and the frontend on Vercel to make the application accessible online.",
      },
    ],

    image: {
      src: "/images/lodgeme.JPG",
      alt: "Lodgeme travel accommodation booking application",
      caption: "Lodgeme accommodation search and booking interface",
    },

    liveUrl: "https://lodgme-client.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/lodgme-client",
  },

  {
    number: "05",
    slug: "clipz-website",
    title: "Clipz Website",
    category: "Video Sharing Web Application",

    description:
      "A video-sharing platform that allows users to upload, store, manage and watch video content, with automatically generated video thumbnails for a better browsing experience.",

    overview:
      "Clipz is a video-sharing web application built using Angular and TypeScript, with Firebase providing backend services and cloud storage. Users can register, upload videos and watch uploaded content. The application stores user information and associates uploaded videos with their respective owners. FFmpeg is used to capture screenshots from the opening seconds of uploaded videos to generate thumbnails for video cards. Firebase supports data storage and basic CRUD operations, while NgRx is used to manage application state and handle complex data interactions.",

    technologies: [
      "Angular",
      "TypeScript",
      "Firebase",
      "Firebase Authentication",
      "Firebase Storage",
      "Cloud Firestore",
      "NgRx",
      "Tailwind CSS",
      "FFmpeg",
    ],

    gradient: "from-purple-500/20 to-violet-900/10",

    responsibilities: [
      "Developed the frontend using Angular and TypeScript to create a video-sharing interface.",
      "Implemented video upload functionality that allows users to upload and manage their video content.",
      "Integrated Firebase services to store user information and manage application data.",
      "Used Firebase Storage to upload and store video files.",
      "Implemented basic CRUD operations for managing video-related information.",
      "Integrated FFmpeg to capture screenshots from the first few seconds of uploaded videos and generate video thumbnails.",
      "Implemented user-specific video association to identify videos uploaded by individual users.",
      "Used NgRx for state management and handling complex application data interactions.",
      "Styled the application using Tailwind CSS to provide a responsive user interface.",
    ],

    challenges: [
      {
        title: "Video upload and storage",
        description:
          "Allowing users to upload video files and store them reliably while associating each video with its uploader.",

        solution:
          "Integrated Firebase Storage for video file management and Firebase database services to maintain video and user-related information.",
      },
      {
        title: "Automatic video thumbnail generation",
        description:
          "Generating visual previews for uploaded videos instead of displaying generic thumbnails.",

        solution:
          "Used FFmpeg to capture screenshots from the opening seconds of videos and use them as thumbnail images in video cards.",
      },
      {
        title: "User and video data management",
        description:
          "Maintaining user information and ensuring uploaded videos are associated with the correct accounts.",

        solution:
          "Used Firebase user identifiers to associate video records with their respective uploaders and manage video-related data.",
      },
      {
        title: "Application state management",
        description:
          "Handling multiple data operations and keeping application state consistent across different components.",

        solution:
          "Integrated NgRx to organize application state and manage complex data interactions.",
      },
    ],

    image: {
      src: "/images/clip.png",
      alt: "Clipz video sharing application",
      caption: "Clipz video upload and browsing interface",
    },

    liveUrl: "https://angular-video-website-upload.vercel.app",
    githubUrl:
      "https://github.com/Adithyavarun-creator/Angular-Video-websiteUpload",
  },
  {
    number: "06",
    slug: "blogpost-frontend",
    title: "BlogPost Frontend",
    category: "Blogging Web Application",
    description:
      "A responsive blogging platform built with Angular 14 and Firebase, allowing users to explore featured articles, browse blogs by technology category and subscribe to receive updates.",
    overview:
      "BlogPost is a blogging frontend application developed using Angular 14 and TypeScript. The platform retrieves blog posts and category information from Firebase and organizes articles into Featured Blogs and All Blogs sections. Users can explore articles based on topics such as Tailwind CSS and Vue.js by selecting the relevant category. The application also provides a subscription feature that allows users to subscribe to blog updates.",
    technologies: ["Angular 14", "TypeScript", "Tailwind CSS", "Firebase"],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed the frontend application using Angular 14 and TypeScript.",
      "Created a responsive blogging interface to display articles and category information.",
      "Integrated Firebase to retrieve blog posts and category content.",
      "Implemented separate sections for Featured Blogs and All Blogs.",
      "Developed category-based filtering to display articles according to selected topics, including Tailwind CSS and Vue.js.",
      "Implemented a blog subscription feature to allow users to subscribe to new content updates.",
      "Used Tailwind CSS to style the application and maintain a consistent user interface.",
    ],
    challenges: [
      {
        title: "Dynamic blog content management",
        description:
          "Displaying blog posts and category information dynamically instead of maintaining static content within the frontend.",
        solution:
          "Integrated Firebase to retrieve blog content and category information and display it dynamically in the Angular application.",
      },
      {
        title: "Blog categorization and filtering",
        description:
          "Allowing users to find relevant articles based on specific technology topics.",
        solution:
          "Implemented category-based filtering so users can select a topic and view the corresponding blog posts.",
      },
      {
        title: "Featured and all blog sections",
        description:
          "Organizing blog content so that featured articles are highlighted while the complete collection remains accessible.",
        solution:
          "Created separate Featured Blogs and All Blogs sections to improve content organization and browsing.",
      },
      {
        title: "Blog subscription functionality",
        description:
          "Providing users with a way to subscribe and receive updates when new blog content becomes available.",
        solution:
          "Implemented a subscription feature within the application to support blog update subscriptions.",
      },
    ],
    image: {
      src: "/images/angular-blog.JPG",
      alt: "BlogPost Angular blogging application",
      caption: "BlogPost featured articles and category browsing interface",
    },
    liveUrl: "https://blog-angular-js.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/blog-angular-js",
  },
  {
    number: "07",
    slug: "blogpost-admin",
    title: "BlogPost Admin",
    category: "Admin Dashboard",
    description:
      "An Angular-based administration dashboard that allows administrators to manage blog posts, categories and subscribers through a dedicated content management interface.",
    overview:
      "BlogPost Admin is a separate administration application developed using Angular 14 and TypeScript to manage the content of the BlogPost frontend. Administrators can create, view, update and delete blog posts, categories and subscriber records. The application uses Angular Reactive Forms to build and validate content management forms, with built-in validation states such as touched, invalid and dirty. Firebase is used to manage the data, allowing changes made in the admin dashboard to be reflected in the frontend application.",
    technologies: [
      "Angular 14",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "Angular Reactive Forms",
    ],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a dedicated admin dashboard using Angular 14 and TypeScript.",
      "Implemented CRUD operations for managing blog posts, categories and subscribers.",
      "Integrated Firebase to manage and update application content.",
      "Built content management forms using Angular Reactive Forms.",
      "Implemented form validation using Angular's touched, invalid and dirty states.",
      "Organized the admin dashboard as a separate Angular application from the public-facing blogging frontend.",
      "Enabled administrators to manage blog content and subscriber information, with updates reflected in the frontend application.",
    ],
    challenges: [
      {
        title: "Separate frontend and admin applications",
        description:
          "Maintaining the public blogging frontend and administration dashboard separately to avoid deployment conflicts and keep their routing structures independent.",
        solution:
          "Developed the admin dashboard as a separate Angular application, allowing the frontend and admin interface to be maintained and deployed independently.",
      },
      {
        title: "Content management operations",
        description:
          "Providing administrators with the ability to manage blog posts, categories and subscribers from one dashboard.",
        solution:
          "Implemented create, read, update and delete operations for the different content types using Angular and Firebase.",
      },
      {
        title: "Form validation and data accuracy",
        description:
          "Ensuring administrators enter valid information when creating or updating blog content.",
        solution:
          "Used Angular Reactive Forms with built-in validation states, including touched, invalid and dirty, to provide form validation and feedback.",
      },
      {
        title: "Synchronizing frontend content",
        description:
          "Ensuring that content changes made by administrators are available to users on the public blogging application.",
        solution:
          "Connected the admin dashboard to Firebase so that managed posts and categories could be retrieved by the frontend application.",
      },
    ],
    image: {
      src: "/images/admin-angular-blog.JPG",
      alt: "BlogPost Admin Angular administration dashboard",
      caption: "BlogPost Admin content and subscriber management dashboard",
    },
    liveUrl: "https://blog-angular-js.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/admin-blog-angular-js",
  },

  {
    number: "08",
    slug: "advanced-dashboard",
    title: "Advanced Dashboard",
    category: "Admin Analytics Dashboard",
    description:
      "A responsive React admin dashboard featuring light and dark themes, team management, invoice tracking, interactive data visualizations and geographical analytics.",
    overview:
      "Advanced Dashboard is an admin-focused web application developed using React.js. It provides administrators with an overview of team information, contact details, invoice updates and user management. The dashboard includes light and dark modes, downloadable PDF invoices, interactive charts and calendar views. Mock API data is used to populate dashboard statistics, while Nivo provides data visualizations and FullCalendar supports calendar functionality. Material UI Data Grid is used to display structured information, including administrator and user roles.",
    technologies: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Material UI",
      "Material UI Data Grid",
      "Nivo Charts",
      "FullCalendar",
      "Mock API Data",
    ],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a responsive admin dashboard using React.js and Tailwind CSS.",
      "Implemented light and dark theme switching for the dashboard interface.",
      "Created dashboard sections for team management, contact information and invoice tracking.",
      "Integrated Nivo chart components to display statistics through pie, bar and line charts.",
      "Implemented geographical data visualization to present worldwide statistics.",
      "Integrated FullCalendar to display calendar information and scheduling views.",
      "Used Material UI Data Grid to display structured administrator and user information.",
      "Implemented invoice downloading functionality to allow administrators to export invoices as PDF files.",
      "Integrated mock API data to populate dashboard statistics and data tables.",
    ],
    challenges: [
      {
        title: "Dashboard data visualization",
        description:
          "Presenting different types of statistical information in a clear and interactive format.",
        solution:
          "Integrated Nivo charts to display pie, bar and line visualizations, along with geographical data representations.",
      },
      {
        title: "Theme management",
        description:
          "Providing a consistent interface across light and dark viewing modes.",
        solution:
          "Implemented light and dark theme switching to allow administrators to change the dashboard appearance.",
      },
      {
        title: "Structured data management",
        description:
          "Displaying administrator, user and team information in organized tables that are easy to navigate.",
        solution:
          "Integrated Material UI Data Grid to present structured records and distinguish administrator and user roles.",
      },
      {
        title: "Invoice generation and downloads",
        description:
          "Allowing administrators to access invoice information and download invoices for further use.",
        solution:
          "Implemented invoice management functionality with PDF download support.",
      },
      {
        title: "Calendar and scheduling views",
        description:
          "Presenting calendar-related information in an organized and interactive interface.",
        solution:
          "Integrated FullCalendar to provide calendar views within the dashboard.",
      },
    ],
    image: {
      src: "/images/advanced-dashboard.JPG",
      alt: "Advanced React admin dashboard with charts and analytics",
      caption: "Advanced Dashboard analytics and administration interface",
    },
    liveUrl: "https://dashboard-react-coral.vercel.app",
    githubUrl:
      "https://github.com/Adithyavarun-creator/Advance-Dashboard-React",
  },

  {
    number: "09",
    slug: "dashboard-with-table-contents",
    title: "Dashboard with Table Contents",
    category: "Admin Dashboard",
    description:
      "A React-based admin dashboard featuring light and dark themes, monthly analytics, interactive data tables, and product and user management.",
    overview:
      "Dashboard with Table Contents is a user-friendly administration dashboard developed using React.js. It provides light and dark theme options and combines statistical charts with structured data tables. The dashboard includes a monthly line chart to visualize average statistics, along with dedicated product and user management pages. Administrators can add products and users, including their images, using Material UI components.",
    technologies: [
      "React.js",
      "JavaScript",
      "Sass",
      "Material UI",
      "Material UI Data Grid",
      "React Line Charts",
    ],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a responsive admin dashboard using React.js and Sass.",
      "Implemented light and dark theme switching.",
      "Created a monthly line chart to visualize average statistics and data trends.",
      "Integrated chart functionality using the React line chart package.",
      "Used Material UI components to build structured product and user management interfaces.",
      "Implemented routing for dedicated Products and Users pages.",
      "Developed functionality to add new products and users, including image uploads.",
      "Organized dashboard information using charts and tabular data for easier administration.",
    ],
    challenges: [
      {
        title: "Dashboard analytics and visualization",
        description:
          "Presenting monthly statistics and average values in a clear visual format that administrators can easily understand.",
        solution:
          "Integrated a React line chart package to display monthly data trends and average statistics.",
      },
      {
        title: "Light and dark theme support",
        description:
          "Providing a comfortable dashboard experience across different viewing preferences.",
        solution:
          "Implemented light and dark theme switching to maintain a consistent interface in both modes.",
      },
      {
        title: "Product and user management",
        description:
          "Organizing product and user information while providing administrators with dedicated management pages.",
        solution:
          "Created separate Products and Users routes and used Material UI components to display and manage records.",
      },
      {
        title: "Adding records with images",
        description:
          "Allowing administrators to add products and users along with their associated images.",
        solution:
          "Implemented data-entry forms with image upload functionality for product and user records.",
      },
    ],
    image: {
      src: "/images/dashboard.JPG",
      alt: "React admin dashboard with tables and monthly analytics",
      caption: "Dashboard with product and user management tables",
    },
    liveUrl: "https://dashboard-react-tables.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/dashboard-react-tables",
  },
  {
    number: "10",
    slug: "twitter-with-nextjs",
    title: "Twitter with Next.js",
    category: "Social Media Web Application",
    description:
      "A Twitter-inspired social media application built with Next.js 13, allowing users to create accounts, publish posts, upload images, interact with tweets and explore user profiles.",
    overview:
      "Twitter with Next.js is a social media application developed using Next.js 13 and TypeScript. The application uses Prisma ORM to define database models and manage data in MongoDB. User registration and login are implemented using NextAuth.js. Authenticated users can upload images, publish and edit tweets, like and comment on posts, view other users' profiles and explore personalized timelines.",
    technologies: [
      "Next.js 13",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Prisma ORM",
      "MongoDB",
      "NextAuth.js",
    ],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a responsive social media application using Next.js 13 and TypeScript.",
      "Implemented user registration and login using NextAuth.js.",
      "Designed Prisma data models for managing users, posts and user sessions.",
      "Integrated MongoDB with Prisma ORM for database operations.",
      "Implemented image upload functionality for user posts.",
      "Developed functionality to create and update tweets.",
      "Implemented post interaction features, including liking and commenting on tweets.",
      "Created user profile pages to display individual user information and posts.",
      "Developed personalized timelines to display posts from users.",
      "Used Tailwind CSS to build a responsive and consistent user interface.",
    ],
    challenges: [
      {
        title: "User authentication and session management",
        description:
          "Providing registration and login functionality while managing authenticated user sessions.",
        solution:
          "Integrated NextAuth.js to handle user authentication and session management within the Next.js application.",
      },
      {
        title: "Database modelling and integration",
        description:
          "Structuring user, post and session information while maintaining database relationships.",
        solution:
          "Used Prisma ORM to define database models and connect the application to MongoDB for data management.",
      },
      {
        title: "Social media interactions",
        description:
          "Allowing users to interact with posts through likes, comments and post updates.",
        solution:
          "Implemented tweet creation, editing, liking and commenting functionality to support user interactions.",
      },
      {
        title: "Image uploads and post creation",
        description:
          "Supporting image uploads as part of the tweet publishing experience.",
        solution:
          "Implemented image upload functionality and connected it with the post creation workflow.",
      },
      {
        title: "User profiles and timelines",
        description:
          "Organizing user-specific content and making posts accessible through individual profiles and timelines.",
        solution:
          "Developed user profile pages and timeline functionality to display relevant posts and user activity.",
      },
    ],
    image: {
      src: "/images/twitternextjs.JPG",
      alt: "Twitter-inspired social media application built with Next.js",
      caption: "Twitter application with user timeline and post interactions",
    },
    liveUrl: "https://twitter-prisma-mongo-db.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/Twitter-Prisma-MongoDB",
  },
  {
    number: "11",
    slug: "music-listen-and-upload",
    title: "Music (Listen & Upload)",
    category: "Music Streaming Web Application",
    description:
      "A Vue.js music application that allows users to upload, listen to and manage their own music collections, with audio playback, multilingual support and Firebase integration.",
    overview:
      "Music (Listen & Upload) is a music management application developed using Vue.js. Users can register, log in, upload their favourite songs, listen to multiple tracks and manage song information. Pinia is used for application state management, while Firebase provides authentication and data storage for user accounts and music collections. Howler.js powers the audio playback functionality. The application also supports English and French through Vue I18n, providing localized content and formatting.",
    technologies: [
      "Vue.js",
      "JavaScript",
      "Tailwind CSS",
      "Pinia",
      "Firebase",
      "Firebase Authentication",
      "Howler.js",
      "Vue I18n",
    ],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a responsive music application using Vue.js and Tailwind CSS.",
      "Implemented user authentication using Firebase Authentication.",
      "Integrated Firebase to store user information and music collection data.",
      "Used Pinia for centralized state management across application components.",
      "Implemented music upload functionality, allowing users to add songs to their collections.",
      "Integrated Howler.js to manage audio playback and song selection.",
      "Developed song management functionality supporting create, read, update and delete operations.",
      "Created user-specific music management pages to display and manage uploaded songs.",
      "Integrated Vue I18n to support English and French translations.",
      "Implemented localized formatting features, including language-specific date, number and pluralization support.",
    ],
    challenges: [
      {
        title: "Music upload and collection management",
        description:
          "Allowing users to upload their own music and manage individual song collections.",
        solution:
          "Integrated Firebase services to manage user and song collection data and implemented CRUD operations for song management.",
      },
      {
        title: "Audio playback management",
        description:
          "Providing users with a smooth listening experience and the ability to select and play specific songs.",
        solution:
          "Integrated Howler.js to handle audio playback and song selection within the Vue.js application.",
      },
      {
        title: "Application state management",
        description:
          "Maintaining consistent user and music collection data across different application components and routes.",
        solution:
          "Used Pinia to centralize application state and manage shared data across the music application.",
      },
      {
        title: "Multilingual application support",
        description:
          "Making the application accessible to English- and French-speaking users while supporting localized content and formatting.",
        solution:
          "Integrated Vue I18n to manage translations and localization features such as pluralization, number formatting and date-time formatting.",
      },
      {
        title: "User-specific music management",
        description:
          "Ensuring users can access and manage their own uploaded music rather than a shared collection.",
        solution:
          "Connected authentication with user-specific music collection data and created dedicated management pages for each user's songs.",
      },
    ],
    image: {
      src: "/images/vuemusic.JPG",
      alt: "Vue.js music upload and listening application",
      caption: "Music application with song collection and audio playback",
    },
    liveUrl: "https://vue-music-application-ivory.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/Vue-Music-Application",
  },
  {
    number: "12",
    slug: "meals-with-api",
    title: "Meals with API",
    category: "Recipe Discovery Web Application",
    description:
      "A Vue.js recipe discovery application that allows users to explore meals, filter recipes alphabetically, search for specific dishes and view ingredients and preparation instructions.",
    overview:
      "Meals with API is a recipe discovery application developed using Vue.js. The application retrieves meal information from a demo meals API and allows users to browse recipes through alphabetical filtering. Users can search for specific meals and ingredients, while each meal has its own dynamic route displaying recipe details, ingredient quantities and a YouTube preparation video link. The application provides a simple way to discover recipes and access cooking instructions.",
    technologies: [
      "Vue.js",
      "JavaScript",
      "Tailwind CSS",
      "REST API",
      "Vue Router",
      "URL Search Parameters",
    ],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a responsive recipe discovery application using Vue.js and Tailwind CSS.",
      "Integrated a demo meals API to retrieve meal and recipe information.",
      "Implemented alphabetical filtering to browse meals based on selected letters.",
      "Developed search functionality to find specific meals and ingredients.",
      "Used URL parameters to support category filtering and searchable navigation.",
      "Implemented dynamic routing to display individual meal details.",
      "Created recipe detail pages showing ingredients and their required quantities.",
      "Integrated YouTube preparation video links to help users follow cooking instructions.",
    ],
    challenges: [
      {
        title: "External API integration",
        description:
          "Retrieving and displaying meal information dynamically from an external API.",
        solution:
          "Integrated a demo meals API to fetch meal data and display recipes within the Vue.js application.",
      },
      {
        title: "Alphabetical meal filtering",
        description:
          "Helping users browse a large collection of meals using an easy alphabetical navigation system.",
        solution:
          "Implemented letter-based filtering so users can select an alphabet letter and view matching meals.",
      },
      {
        title: "Meal and ingredient search",
        description:
          "Allowing users to find specific recipes and ingredients without manually browsing the entire collection.",
        solution:
          "Implemented search functionality and used URL search parameters to support filtering and navigation.",
      },
      {
        title: "Dynamic recipe detail pages",
        description:
          "Displaying individual recipe information, including ingredients, quantities and preparation resources.",
        solution:
          "Used Vue Router to create dynamic routes for individual meals and display their recipe details and YouTube preparation links.",
      },
    ],
    image: {
      src: "/images/vue-meals.JPG",
      alt: "Vue.js meals and recipe discovery application",
      caption: "Meals application with alphabetical recipe browsing",
    },
    liveUrl: "https://vuex-with-api.vercel.app/by-letter/A",
    githubUrl: "https://github.com/Adithyavarun-creator/Vuex-with-API",
  },
  {
    number: "13",
    slug: "notflix",
    title: "Notflix",
    category: "Movie Discovery Web Application",
    description:
      "A React-based movie discovery application that fetches movie information from the TMDB API, allowing users to browse popular movies, search for titles and explore detailed movie information.",
    overview:
      "Notflix is a movie discovery application developed using React.js and Styled Components. The application integrates with the TMDB API to retrieve and display movie information on the homepage. Users can search for their favourite movies through a search interface and navigate to individual movie detail pages to explore additional information. The application provides a responsive interface for browsing and discovering movies.",
    technologies: [
      "React.js",
      "JavaScript",
      "Styled Components",
      "REST API",
      "TMDB API",
      "React Router",
    ],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a movie discovery interface using React.js.",
      "Integrated the TMDB API to retrieve movie information dynamically.",
      "Implemented a homepage to display movie listings.",
      "Developed a search feature to help users find specific movie titles.",
      "Implemented individual movie detail pages to display additional information.",
      "Used Styled Components to create reusable and maintainable component-level styles.",
      "Organized the application navigation to provide access to movie listings and individual movie pages.",
    ],
    challenges: [
      {
        title: "TMDB API integration",
        description:
          "Retrieving movie information from an external API and displaying it dynamically within the application.",
        solution:
          "Integrated the TMDB API to fetch movie listings and populate the homepage with movie information.",
      },
      {
        title: "Movie search functionality",
        description:
          "Allowing users to quickly find movies by entering their preferred movie titles.",
        solution:
          "Implemented a search interface to retrieve and display matching movie results.",
      },
      {
        title: "Individual movie details",
        description:
          "Providing a dedicated page where users can explore information about a selected movie.",
        solution:
          "Created individual movie detail pages and connected them to the movie listings through application navigation.",
      },
      {
        title: "Reusable styling and interface design",
        description:
          "Maintaining consistent styling across the homepage, search interface and movie detail pages.",
        solution:
          "Used Styled Components to organize component-level styles and maintain a consistent application design.",
      },
    ],
    image: {
      src: "/images/notflix.JPG",
      alt: "Notflix React movie discovery application",
      caption: "Notflix movie browsing and discovery interface",
    },
    liveUrl: "https://sendsteps.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/sendsteps-notflix",
  },
  {
    number: "14",
    slug: "scan-and-pay",
    title: "Scan and Pay",
    category: "QR-Based Payment Application",
    description:
      "A QR-code-based payment application developed for a Spanish company, allowing dormitory residents to pay for washing machine usage online, receive payment confirmation and download invoices.",
    overview:
      "Scan and Pay is a payment application developed for a company in Seville, Spain, to automate payments for washing machine usage in a dormitory. Users scan a QR code to access the payment page, enter their details, select the washing machine they want to use and choose the payment amount in euros. Stripe is integrated to process card payments and handle payment outcomes. After a successful transaction, users receive a confirmation message and can download an invoice containing their payment details and washing machine information. The application also supports multiple languages through i18next.",
    technologies: [
      "React.js",
      "JavaScript",
      "Stripe",
      "Firebase",
      "i18next",
      "QR Code Integration",
    ],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a responsive payment application using React.js.",
      "Implemented a QR-code-based entry flow to direct users to the payment page.",
      "Created payment forms to collect user details and washing machine information.",
      "Implemented payment amount selection in euros based on washing machine usage.",
      "Integrated Stripe to support online card payment processing.",
      "Implemented payment status handling to display successful and failed transaction messages.",
      "Developed invoice generation and download functionality containing payment details and washing machine information.",
      "Integrated i18next to provide multilingual support across the application.",
      "Used Firebase as part of the application technology stack.",
    ],
    challenges: [
      {
        title: "QR-code-based payment access",
        description:
          "Providing residents with a quick way to access the payment page for their selected washing machine without manually navigating through the application.",
        solution:
          "Implemented a QR-code-based entry flow that directs users to the payment page.",
      },
      {
        title: "Online payment processing",
        description:
          "Allowing users to enter their card details and securely complete payments for washing machine usage.",
        solution:
          "Integrated Stripe to process card payments and handle the payment workflow.",
      },
      {
        title: "Payment status and user feedback",
        description:
          "Clearly informing users whether their payment was successful or encountered an error.",
        solution:
          "Implemented payment status handling with confirmation dialogs for successful and failed transactions.",
      },
      {
        title: "Invoice generation and downloads",
        description:
          "Providing users with a downloadable payment record containing transaction details and the selected washing machine number.",
        solution:
          "Implemented invoice generation and download functionality after successful payment.",
      },
      {
        title: "Multilingual application support",
        description:
          "Making the payment application accessible to users who speak different languages.",
        solution:
          "Integrated i18next to manage translations and provide multilingual content throughout the website.",
      },
    ],
    image: {
      src: "/images/qrcode-payment.png",
      alt: "Scan and Pay QR-based washing machine payment application",
      caption: "QR-based washing machine payment and invoice interface",
    },
    liveUrl: "https://superb-nasturtium-5b7e56.netlify.app",
    githubUrl: "https://github.com/Adithyavarun-creator/netlify-4gl",
  },

  {
    number: "15",
    slug: "nest-postgresql",
    title: "Nest PostgreSQL",
    category: "Backend REST API",
    description:
      "A backend application built with NestJS, TypeScript and PostgreSQL, featuring relational database models, TypeORM integration and CRUD operations for managing books and users.",
    overview:
      "Nest PostgreSQL is a backend application developed using NestJS and TypeScript. The project integrates PostgreSQL as the relational database and TypeORM as the object-relational mapper to manage database entities and relationships. Book and User models are defined and connected through relational associations. The application provides CRUD operations for creating, retrieving, updating and deleting book and user records, with data persisted in PostgreSQL.",
    technologies: [
      "NestJS",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "TypeORM",
      "REST API",
      "Postman",
    ],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a backend application using NestJS and TypeScript.",
      "Integrated PostgreSQL to store and manage application data.",
      "Configured TypeORM to map TypeScript entities to relational database tables.",
      "Designed Book and User entities with relational associations.",
      "Implemented CRUD operations for managing book records.",
      "Implemented CRUD operations for managing user records.",
      "Established relationships between users and their associated book records.",
      "Created REST API endpoints to perform database operations.",
      "Used Postman to test API endpoints and verify CRUD functionality.",
    ],
    challenges: [
      {
        title: "PostgreSQL database integration",
        description:
          "Connecting the NestJS application to a relational database and managing structured application data.",
        solution:
          "Integrated PostgreSQL with NestJS and configured TypeORM for database communication and entity management.",
      },
      {
        title: "Entity modelling and relationships",
        description:
          "Designing structured Book and User models while maintaining relationships between related records.",
        solution:
          "Created TypeORM entities for books and users and configured their relational associations.",
      },
      {
        title: "CRUD operation implementation",
        description:
          "Providing complete data management functionality for book and user records.",
        solution:
          "Implemented create, read, update and delete operations through NestJS services and REST API endpoints.",
      },
      {
        title: "API testing and validation",
        description:
          "Verifying that API endpoints correctly process requests and interact with the PostgreSQL database.",
        solution:
          "Used Postman to send API requests, test CRUD operations and verify the returned responses.",
      },
    ],
    image: {
      src: "/images/postgresql-1.JPG",
      alt: "NestJS PostgreSQL backend API project",
      caption: "NestJS application with PostgreSQL and TypeORM integration",
    },
    githubUrl:
      "https://github.com/Adithyavarun-creator/nest-postgresql-typeorm",
  },

  {
    number: "16",
    slug: "youtube-clone",
    title: "YouTube Clone",
    category: "Video Streaming Web Application",
    description:
      "A YouTube-inspired video browsing application built with React.js and Material UI, allowing users to explore trending videos, search for specific content, visit channel pages and discover suggested videos.",
    overview:
      "YouTube Clone is a video discovery application developed using React.js and Material UI. The application integrates with RapidAPI to retrieve video information based on trending content and user searches. Users can browse trending videos, search for specific videos, open video pages and explore related suggestions. Each video displays its title, channel name and other relevant information. Dedicated channel pages provide access to channel-related content.",
    technologies: [
      "React.js",
      "JavaScript",
      "Material UI",
      "RapidAPI",
      "REST API",
    ],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a responsive video browsing application using React.js.",
      "Used Material UI components to build the application interface.",
      "Integrated RapidAPI to retrieve trending video information.",
      "Implemented a search feature to find videos based on user queries.",
      "Created video listing components displaying titles, channel names and video information.",
      "Implemented individual video pages for viewing selected content.",
      "Developed dedicated channel pages to display channel-related information.",
      "Implemented suggested video sections to help users discover related content.",
    ],
    challenges: [
      {
        title: "External video API integration",
        description:
          "Retrieving trending video information and displaying dynamic content from an external API.",
        solution:
          "Integrated RapidAPI to fetch video data and populate the application with trending content.",
      },
      {
        title: "Video search functionality",
        description:
          "Allowing users to find specific videos without manually browsing the trending video list.",
        solution:
          "Implemented a search interface that retrieves matching video results based on user queries.",
      },
      {
        title: "Video and channel navigation",
        description:
          "Providing users with access to individual video pages and corresponding channel information.",
        solution:
          "Created dedicated video and channel pages to organize content and improve application navigation.",
      },
      {
        title: "Related video discovery",
        description:
          "Helping users discover additional content related to the video they are viewing.",
        solution:
          "Implemented suggested video sections displaying additional video recommendations.",
      },
    ],
    image: {
      src: "/images/youtube-image.png",
      alt: "React YouTube-inspired video browsing application",
      caption: "YouTube Clone trending videos and search interface",
    },
    liveUrl: "https://react-youtube-clone-ogxq.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/react-youtube-clone",
  },

  {
    number: "17",
    slug: "rick-and-morty-graphql",
    title: "Rick and Morty API",
    category: "GraphQL API Integration",
    description:
      "A React application demonstrating GraphQL integration through the Rick and Morty API, allowing users to retrieve and explore episode information using dynamic queries.",
    overview:
      "Rick and Morty API is a React application developed to demonstrate GraphQL integration and data fetching. It connects to the Rick and Morty GraphQL API to retrieve episode information, including episode titles and related details. GraphQL queries are used to request specific data, while React hooks such as useQuery and useLazyQuery manage data fetching within the frontend. Styled Components is used to create the application interface.",
    technologies: [
      "React.js",
      "JavaScript",
      "GraphQL",
      "Apollo Client",
      "GraphQL Hooks",
      "Styled Components",
      "Rick and Morty API",
    ],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a React application to demonstrate GraphQL API integration.",
      "Integrated the Rick and Morty GraphQL API to retrieve episode information.",
      "Created GraphQL queries to request specific episode data and related fields.",
      "Used the useQuery hook to fetch data when components are rendered.",
      "Implemented useLazyQuery to trigger data fetching based on user interactions.",
      "Displayed retrieved episode information, including episode titles and details.",
      "Used Styled Components to create and organize the application interface.",
    ],
    challenges: [
      {
        title: "GraphQL API integration",
        description:
          "Connecting a React application to an external GraphQL API and retrieving structured episode information.",
        solution:
          "Integrated the Rick and Morty GraphQL API and created queries to request the required episode data.",
      },
      {
        title: "Query-based data fetching",
        description:
          "Retrieving only the required fields from the API rather than requesting unnecessary information.",
        solution:
          "Used GraphQL queries to specify the episode information needed by the frontend.",
      },
      {
        title: "Managing API requests with React hooks",
        description:
          "Supporting both automatic data fetching and requests triggered by user interactions.",
        solution:
          "Used useQuery for component-based data fetching and useLazyQuery for on-demand queries.",
      },
      {
        title: "Displaying dynamic API responses",
        description:
          "Presenting retrieved episode information in a clear and organized interface.",
        solution:
          "Connected GraphQL query results to React components and styled the displayed content using Styled Components.",
      },
    ],
    image: {
      src: "/images/rickmorty.png",
      alt: "Rick and Morty GraphQL API React application",
      caption: "Rick and Morty episode data retrieved through GraphQL",
    },
    liveUrl: "https://react-graphql-api.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/react-graphql-api",
  },
  {
    number: "19",
    slug: "ecommerce-app",
    title: "ECommerce App",
    category: "E-Commerce Web Application",
    description:
      "An Angular-based e-commerce application that retrieves products and categories from an external API, manages shopping cart state with RxJS and supports online payments through Stripe.",
    overview:
      "ECommerce App is an online shopping application developed using Angular and TypeScript. The application integrates with the Fake Store API to retrieve product information and categories for display on the homepage. RxJS is used to manage reactive application data, including shopping cart updates and total price calculations. The application also connects to a Node.js backend responsible for handling Stripe payment operations, providing an end-to-end shopping and checkout experience.",
    technologies: [
      "Angular",
      "TypeScript",
      "RxJS",
      "Fake Store API",
      "Node.js",
      "Stripe",
      "Angular Material",
      "REST API",
    ],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a responsive e-commerce frontend using Angular and TypeScript.",
      "Integrated the Fake Store API to retrieve product information and categories.",
      "Implemented product listing and category-based browsing functionality.",
      "Used RxJS to manage reactive shopping cart data and active subscriptions.",
      "Implemented shopping cart functionality with dynamic item and quantity updates.",
      "Developed total price calculations based on the current shopping cart contents.",
      "Connected the Angular frontend to a Node.js backend for payment processing.",
      "Integrated Stripe to support online payment operations.",
      "Used Angular Material components to build the application interface.",
    ],
    challenges: [
      {
        title: "External product API integration",
        description:
          "Retrieving product information and categories dynamically instead of maintaining product data directly in the frontend.",
        solution:
          "Integrated the Fake Store API to fetch product details and category information for the application.",
      },
      {
        title: "Reactive shopping cart management",
        description:
          "Keeping shopping cart information and total prices synchronized as users add, update or remove products.",
        solution:
          "Used RxJS observables and subscriptions to manage cart state reactively and update the total amount.",
      },
      {
        title: "Frontend and backend integration",
        description:
          "Connecting the Angular application with a separate Node.js backend to handle payment operations.",
        solution:
          "Integrated the frontend with Node.js backend endpoints responsible for processing payment requests.",
      },
      {
        title: "Stripe payment integration",
        description:
          "Supporting online payments as part of the shopping checkout workflow.",
        solution:
          "Integrated Stripe payment functionality through the Node.js backend to handle payment operations.",
      },
    ],
    image: {
      src: "/images/angular-fakestore.png",
      alt: "Angular e-commerce application with product listings",
      caption: "ECommerce App product catalogue and shopping interface",
    },
    liveUrl: "https://angular-ecommerce-fakeapi.vercel.app",
    githubUrl:
      "https://github.com/Adithyavarun-creator/Angular-ECommerce-store",
  },
  {
    number: "20",
    slug: "ecommerce-clothing",
    title: "Ecommerce Clothing",
    category: "E-Commerce Web Application",
    description:
      "A clothing e-commerce application built with React.js, Firebase and Stripe, featuring shopping cart management, online payments and purchase history tracking.",
    overview:
      "Ecommerce Clothing is an online shopping application developed using React.js and Firebase. The application allows users to browse clothing products, add items to their shopping cart and complete purchases through Stripe. Payment status is checked and confirmed through Stripe, while purchase history details are stored in Firebase to maintain a record of completed transactions.",
    technologies: ["React.js", "JavaScript", "Firebase", "Stripe", "Redux"],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a clothing e-commerce application using React.js.",
      "Implemented shopping cart functionality for adding and managing selected products.",
      "Integrated Stripe to support online payment processing.",
      "Implemented payment status verification to identify successful transactions.",
      "Integrated Firebase to store purchase history and transaction-related information.",
      "Connected the payment workflow with purchase history management.",
      "Used Redux for managing shared application state, if applicable in the project implementation.",
    ],
    challenges: [
      {
        title: "Shopping cart management",
        description:
          "Allowing users to select clothing products and manage their shopping cart before checkout.",
        solution:
          "Implemented cart functionality to manage selected products and prepare them for the checkout process.",
      },
      {
        title: "Stripe payment integration",
        description:
          "Supporting online payments and identifying whether a customer's transaction has been completed successfully.",
        solution:
          "Integrated Stripe payment processing and implemented payment status checks to confirm transaction outcomes.",
      },
      {
        title: "Purchase history management",
        description:
          "Maintaining a record of customer purchases after successful payment.",
        solution:
          "Integrated Firebase to store purchase history and related transaction information.",
      },
      {
        title: "Payment and order consistency",
        description:
          "Ensuring purchase records are associated with confirmed payments rather than unsuccessful transactions.",
        solution:
          "Connected payment confirmation with the purchase history workflow so transaction records could be saved after successful payment.",
      },
    ],
    image: {
      src: "/images/crown-basic.png",
      alt: "React clothing e-commerce application",
      caption: "Clothing store shopping cart and checkout interface",
    },
    liveUrl: "https://clothing-store-with-redux-2t6w.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/clothing-try-two",
  },
  {
    number: "21",
    slug: "instagram-clone",
    title: "Instagram Clone",
    category: "Social Media Frontend",
    description:
      "An Instagram-inspired frontend application built with Next.js, recreating the familiar social media layout using responsive components and CSS Flexbox.",
    overview:
      "Instagram Clone is a frontend project developed using Next.js to demonstrate modern web layout techniques and component-based UI development. The application recreates the visual structure of an Instagram-style interface, using CSS Flexbox to organize content, navigation and responsive page elements. The project focuses on frontend design, layout composition and responsive user interface development.",
    technologies: ["Next.js", "React", "JavaScript", "CSS Flexbox"],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed an Instagram-inspired frontend using Next.js and React.",
      "Recreated the visual layout of a social media interface.",
      "Used CSS Flexbox to organize page sections and align interface elements.",
      "Built reusable components to structure the frontend.",
      "Worked on responsive layout behaviour for different screen sizes.",
      "Focused on visual consistency and spacing across the application.",
    ],
    challenges: [
      {
        title: "Social media interface recreation",
        description:
          "Recreating the layout and visual structure of a familiar social media platform.",
        solution:
          "Built the interface using reusable React components and structured page sections.",
      },
      {
        title: "Flexbox-based layout design",
        description:
          "Organizing navigation, content areas and interface elements while maintaining consistent alignment.",
        solution:
          "Used CSS Flexbox to manage element positioning, spacing and alignment throughout the application.",
      },
      {
        title: "Responsive frontend layout",
        description:
          "Maintaining a usable interface across different screen sizes.",
        solution:
          "Applied responsive styling and flexible layouts to adapt the interface to different viewport widths.",
      },
    ],
    image: {
      src: "/images/insta.JPG",
      alt: "Instagram-inspired frontend built with Next.js",
      caption: "Instagram Clone social media interface",
    },
    liveUrl: "https://nextjs-instagram-clone-lth7.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/Nextjs-Instagram-clone",
  },
  {
    number: "22",
    slug: "blog-with-firebase",
    title: "Blog with Firebase",
    category: "Blogging Web Application",
    description:
      "A React-based blogging application integrated with Firebase, allowing users to register, log in, create blog posts with images and explore individual articles.",
    overview:
      "Blog with Firebase is a content-sharing application developed using React.js and Firebase. Users can register and log in to access the blogging platform, where they can view a collection of published blog posts and open individual articles to read their content. The application also allows users to create blog posts and upload images, with Firebase generating and storing image URLs for use within the posts.",
    technologies: [
      "React.js",
      "JavaScript",
      "Firebase",
      "Firebase Authentication",
      "Firebase Storage",
    ],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a blogging application using React.js.",
      "Implemented user registration and login functionality using Firebase Authentication.",
      "Integrated Firebase to manage blog-related application data.",
      "Implemented blog creation functionality for publishing new articles.",
      "Developed image upload functionality for blog posts.",
      "Integrated Firebase Storage to upload images and retrieve their download URLs.",
      "Created a blog listing page to display available articles.",
      "Implemented individual blog detail pages to display selected article content.",
    ],
    challenges: [
      {
        title: "User authentication",
        description:
          "Providing users with registration and login functionality to access the blogging application.",
        solution:
          "Integrated Firebase Authentication to manage user registration and login.",
      },
      {
        title: "Blog creation and content management",
        description:
          "Allowing users to create and publish blog posts with their associated content.",
        solution:
          "Implemented blog creation functionality and connected it with Firebase for storing blog information.",
      },
      {
        title: "Image upload and URL management",
        description:
          "Allowing users to upload images and use them within their blog posts.",
        solution:
          "Integrated Firebase Storage to upload images and retrieve their download URLs for displaying them in blog content.",
      },
      {
        title: "Blog listing and detail navigation",
        description:
          "Making published articles accessible through a blog listing page and individual article views.",
        solution:
          "Developed a blog listing interface with navigation to dedicated pages for displaying individual blog content.",
      },
    ],
    image: {
      src: "/images/blog-firebase.JPG",
      alt: "React blogging application integrated with Firebase",
      caption: "Blog with Firebase article listing and content interface",
    },
    liveUrl: "https://blog-firebase-yhff.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/blog-firebase",
  },
  {
    number: "23",
    slug: "monsters-card",
    title: "Monsters Card",
    category: "API-Based Search Application",
    description:
      "A React-based application that displays monster characters in a card layout, allowing users to explore characters and search by name.",
    overview:
      "Monsters Card, also known as Monsters Rolodex, is a React.js application that demonstrates API integration and dynamic content filtering. The application retrieves monster character information, including names and images, and displays the results in an organized card layout. Users can use the search functionality to find specific monsters by name, with the displayed cards updating according to their search input.",
    technologies: ["React.js", "JavaScript", "REST API", "CSS"],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a monster character card application using React.js.",
      "Integrated an external API to retrieve monster character information and images.",
      "Created reusable card components to display individual monster details.",
      "Implemented a search input to filter monsters by name.",
      "Used React state to manage search input and dynamically update displayed results.",
      "Organized the interface into a responsive card layout.",
    ],
    challenges: [
      {
        title: "External API integration",
        description:
          "Retrieving monster names, images and other character information from an external data source.",
        solution:
          "Integrated an API to fetch character data and display it dynamically within the React application.",
      },
      {
        title: "Dynamic search functionality",
        description:
          "Helping users quickly find a specific monster from the available character collection.",
        solution:
          "Implemented name-based filtering that updates the displayed cards according to the user's search input.",
      },
      {
        title: "Reusable card components",
        description:
          "Displaying multiple characters consistently without duplicating interface code.",
        solution:
          "Created reusable React components to render monster images and names in a consistent card layout.",
      },
    ],
    image: {
      src: "/images/monsters.png",
      alt: "Monsters Rolodex React application",
      caption: "Monsters Card character collection and search interface",
    },
    liveUrl: "https://monsters-rolodex-hnkz.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/monsters-rolodex",
  },
  {
    number: "24",
    slug: "react-gym",
    title: "React Gym",
    category: "Fitness Website",
    description:
      "A responsive gym website built with React.js, featuring exercise information, animated sections, calorie-related counters and membership pricing plans.",
    overview:
      "React Gym is a frontend fitness website developed using React.js. The application presents gym and exercise-related information through visually engaging sections, including exercise details, image cards and membership pricing plans. It also incorporates animations and animated counter components to display calorie-related statistics. The project focuses on creating an attractive, interactive and responsive user experience through layout design, visual elements and interface animations.",
    technologies: [
      "React.js",
      "JavaScript",
      "CSS",
      "React Animation Libraries",
    ],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a fitness website using React.js.",
      "Created responsive sections to present gym information and exercise details.",
      "Implemented exercise information cards with images and descriptions.",
      "Added animated counter components to display calorie-related statistics.",
      "Integrated interface animations to improve the visual experience.",
      "Designed membership pricing sections to present different gym plans.",
      "Focused on layout, typography, images and visual consistency across the website.",
    ],
    challenges: [
      {
        title: "Engaging fitness website design",
        description:
          "Creating a visually appealing interface that presents gym information, exercises and membership options clearly.",
        solution:
          "Organized the website into structured sections using image cards, text content, visual elements and membership pricing layouts.",
      },
      {
        title: "Animated statistics and counters",
        description:
          "Displaying calorie-related statistics through animated numerical counters.",
        solution:
          "Integrated counter functionality to animate numerical values and make the statistics more engaging.",
      },
      {
        title: "Exercise information presentation",
        description:
          "Presenting exercise details in a format that visitors can easily browse and understand.",
        solution:
          "Created image-based exercise cards with supporting text and descriptions.",
      },
      {
        title: "Responsive visual experience",
        description:
          "Maintaining a consistent design across different screen sizes while using animations and visual elements.",
        solution:
          "Applied responsive styling and interface animations to create a consistent browsing experience.",
      },
    ],
    image: {
      src: "/images/gym.png",
      alt: "React Gym fitness website",
      caption: "React Gym exercise information and membership plans",
    },
    liveUrl: "https://react-gym-frontend-kwwg.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/react-gym-frontend",
  },
  {
    number: "25",
    slug: "comfy-store",
    title: "Comfy Store",
    category: "E-Commerce Web Application",
    description:
      "A React-based furniture shopping application featuring product listings, colour variations, user authentication and Stripe payment integration.",
    overview:
      "Comfy Store is an online furniture shopping application developed using React.js and React Hooks. The platform allows users to browse furniture products, explore available colour variations and proceed through the purchasing workflow. User authentication is implemented using OAuth, while Stripe is integrated to support payment processing and payment status verification. The application focuses on providing a straightforward shopping experience with product browsing and secure checkout functionality.",
    technologies: [
      "React.js",
      "JavaScript",
      "React Hooks",
      "OAuth Authentication",
      "Stripe",
      "CSS",
    ],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a furniture e-commerce application using React.js.",
      "Created product listing interfaces to display available furniture items.",
      "Implemented product colour variations to allow users to explore different options.",
      "Integrated OAuth authentication to support user login.",
      "Developed the shopping and purchasing workflow for customers.",
      "Integrated Stripe to support online payment processing.",
      "Implemented payment status verification as part of the checkout process.",
      "Used React Hooks to manage component state and application interactions.",
    ],
    challenges: [
      {
        title: "Product browsing and colour variations",
        description:
          "Presenting furniture products with different colour options while keeping the shopping interface easy to navigate.",
        solution:
          "Developed product listing components and colour variation selection to help users explore available product options.",
      },
      {
        title: "User authentication",
        description:
          "Providing authenticated access to the purchasing workflow.",
        solution:
          "Integrated OAuth authentication to support user sign-in and access to the application.",
      },
      {
        title: "Online payment processing",
        description:
          "Integrating payment functionality into the furniture purchasing workflow.",
        solution:
          "Integrated Stripe to handle payment processing and support payment status verification.",
      },
      {
        title: "Shopping workflow",
        description:
          "Connecting product selection and checkout into a straightforward purchasing experience.",
        solution:
          "Structured the application around product browsing, selection and checkout interactions.",
      },
    ],
    image: {
      src: "/images/comfy.png",
      alt: "Comfy Store furniture e-commerce application",
      caption: "Comfy Store furniture products and shopping interface",
    },
    liveUrl: "https://comfystoreperfect.netlify.app",
    githubUrl:
      "https://github.com/Adithyavarun-creator/comfy-online-store-react-hooks",
  },
  {
    number: "26",
    slug: "react-formik",
    title: "React Formik",
    category: "Form Validation Application",
    description:
      "A React application demonstrating form handling and field validation using Formik and Yup, with clear validation messages for user inputs.",
    overview:
      "React Formik is a form-handling application developed using React.js, Formik and Yup. The project demonstrates how to manage form values, validate user input and display meaningful error messages. It includes fields such as name, email and phone number, with validation rules to check required values and ensure that the entered data follows the expected format. Formik simplifies form state management, while Yup provides a structured approach to defining validation schemas.",
    technologies: ["React.js", "JavaScript", "Formik", "Yup", "CSS"],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a form-handling application using React.js.",
      "Integrated Formik to manage form values, submission and validation state.",
      "Used Yup to define validation schemas for form fields.",
      "Implemented validation for name, email and phone number fields.",
      "Displayed field-specific error messages when user input did not meet validation requirements.",
      "Handled form submission and managed user input through reusable form logic.",
      "Designed a clear form interface to demonstrate validation behaviour.",
    ],
    challenges: [
      {
        title: "Form state management",
        description:
          "Managing multiple form fields and their values without writing repetitive state-handling logic.",
        solution:
          "Integrated Formik to manage field values, touched states and form submission.",
      },
      {
        title: "Field validation",
        description:
          "Validating different input types, including names, email addresses and phone numbers.",
        solution:
          "Used Yup validation schemas to define rules for each field and check user input.",
      },
      {
        title: "Clear validation feedback",
        description:
          "Helping users understand which fields contain invalid or missing information.",
        solution:
          "Displayed field-specific error messages based on Formik's validation state and Yup validation results.",
      },
    ],
    image: {
      src: "/images/formik.png",
      alt: "React Formik and Yup form validation application",
      caption: "React form with field validation and error messages",
    },
    liveUrl: "https://react-formik-3qo1.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/react-formik",
  },
  {
    number: "27",
    slug: "material-ui-facebook-clone",
    title: "Material-UI Facebook Clone",
    category: "Social Media Frontend",
    description:
      "A Facebook-inspired frontend application built with React.js and Material UI, recreating familiar social media interface elements using reusable UI components.",
    overview:
      "Material-UI Facebook Clone is a frontend project developed using React.js and Material UI. The application recreates the visual layout of a Facebook-style interface, demonstrating how component libraries can simplify frontend development. Material UI components and styling properties are used to build the interface directly within JSX, reducing the need to create separate CSS rules for many individual elements. The project focuses on component composition, UI consistency and responsive layout design.",
    technologies: ["React.js", "JavaScript", "Material UI", "CSS"],
    gradient: "from-purple-500/20 to-violet-900/10",
    responsibilities: [
      "Developed a Facebook-inspired frontend using React.js.",
      "Integrated Material UI to build reusable interface components.",
      "Recreated the visual structure of a social media platform.",
      "Used Material UI component properties and styling options to customize interface elements within JSX.",
      "Organized the interface into reusable React components.",
      "Focused on layout, spacing and visual consistency across the application.",
    ],
    challenges: [
      {
        title: "Social media interface recreation",
        description:
          "Recreating the familiar layout of a social media platform using a component-based frontend approach.",
        solution:
          "Built the interface with reusable React components and Material UI elements.",
      },
      {
        title: "Component-based styling",
        description:
          "Applying consistent styling without relying on separate CSS rules for every interface element.",
        solution:
          "Used Material UI component properties and styling capabilities to customize the appearance of UI elements directly within JSX.",
      },
      {
        title: "Reusable UI components",
        description:
          "Maintaining consistent design and structure across different sections of the application.",
        solution:
          "Organized the interface into reusable React components to simplify development and maintainability.",
      },
    ],
    image: {
      src: "/images/miui.png",
      alt: "Facebook-inspired frontend built with React and Material UI",
      caption: "Material UI Facebook-inspired social media interface",
    },
    liveUrl: "https://react-material-ui-epis.vercel.app",
    githubUrl: "https://github.com/Adithyavarun-creator/React-MaterialUI",
  },
];
