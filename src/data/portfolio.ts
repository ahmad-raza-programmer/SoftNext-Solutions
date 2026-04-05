export const portfolio = [
  {
    id: 1,
    title: 'FinTech Dashboard',
    category: 'Web',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    tags: ['React', 'Node.js', 'AWS'],
    fullDescription: 'A comprehensive financial dashboard for a leading FinTech startup, enabling users to track investments, manage portfolios, and analyze market trends in real-time.',
    challenge: 'The client needed a highly secure, real-time dashboard capable of processing millions of transactions without latency while maintaining strict financial compliance.',
    solution: 'We built a scalable microservices architecture using Node.js and AWS, with a responsive React frontend optimized for performance. WebSockets were implemented for real-time market data streaming.',
    results: ['Reduced data load time by 40%', 'Increased user engagement by 25%', 'Zero security breaches in 2 years'],
    testimonial: {
      quote: 'SoftNext Solutions delivered a product that exceeded our expectations in both performance and security. Our users love the new interface.',
      author: 'John Doe',
      role: 'CEO, FinTech Startup'
    },
    gallery: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80'
    ]
  },
  {
    id: 2,
    title: 'HealthTrack App',
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
    tags: ['React Native', 'Firebase'],
    fullDescription: 'A cross-platform mobile application designed to help users track their daily fitness activities, monitor vital signs, and connect with healthcare professionals.',
    challenge: 'Integrating with various wearable devices and ensuring HIPAA-compliant data storage while maintaining a smooth user experience.',
    solution: 'Developed using React Native for a unified codebase. Implemented Firebase for secure, real-time data synchronization and built custom native modules for Bluetooth wearable integration.',
    results: ['100,000+ downloads in first month', '4.8 star average app store rating', 'Seamless integration with 15+ wearables'],
    testimonial: {
      quote: 'The mobile app they built for us exceeded all expectations. User engagement has doubled since launch.',
      author: 'David Chen',
      role: 'Product Manager, HealthSync'
    },
    gallery: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
      'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=800&q=80'
    ]
  },
  {
    id: 3,
    title: 'Cloud Migration Strategy',
    category: 'Cloud',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80',
    tags: ['Azure', 'Docker', 'Kubernetes'],
    fullDescription: 'A complete infrastructure overhaul for a legacy enterprise system, migrating their on-premise servers to a highly available cloud architecture.',
    challenge: 'Migrating petabytes of data with zero downtime and refactoring monolithic applications into microservices.',
    solution: 'Utilized Docker and Kubernetes for container orchestration on Microsoft Azure. Implemented a phased migration strategy to ensure continuous availability.',
    results: ['99.99% uptime achieved', 'Infrastructure costs reduced by 35%', 'Deployment time cut from days to hours'],
    testimonial: {
      quote: 'SoftNext Solutions transformed our legacy systems into a modern, scalable platform. Their expertise in cloud architecture is unmatched.',
      author: 'Sarah Jenkins',
      role: 'CTO, TechFlow Inc.'
    },
    gallery: [
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80'
    ]
  },
  {
    id: 4,
    title: 'E-Commerce Redesign',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
    tags: ['Figma', 'UI/UX'],
    fullDescription: 'A complete UX/UI overhaul for a major online retailer, focusing on improving the checkout flow and mobile shopping experience.',
    challenge: 'High cart abandonment rates and a dated interface that was difficult to navigate on mobile devices.',
    solution: 'Conducted extensive user research and A/B testing. Redesigned the entire user journey in Figma, focusing on a mobile-first approach and a frictionless one-page checkout.',
    results: ['Cart abandonment reduced by 22%', 'Mobile conversion rate increased by 45%', 'Winner of Best E-commerce UX Award 2025'],
    testimonial: {
      quote: 'Exceptional UI/UX design work. They truly understand how to create intuitive interfaces that users love.',
      author: 'Emily Rodriguez',
      role: 'Marketing Director, RetailNova'
    },
    gallery: [
      'https://images.unsplash.com/photo-1586880244406-556ebe35f282?w=800&q=80',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80'
    ]
  },
  {
    id: 5,
    title: 'Smart Retail Analytics',
    category: 'AI',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    tags: ['Python', 'TensorFlow'],
    fullDescription: 'An AI-powered analytics platform that helps brick-and-mortar retailers understand customer foot traffic and optimize store layouts.',
    challenge: 'Processing massive amounts of video feed data in real-time to extract meaningful insights without violating customer privacy.',
    solution: 'Developed custom computer vision models using TensorFlow to track anonymized movement patterns. Built a Python backend to process and aggregate the data.',
    results: ['Store layout optimization led to 15% sales increase', 'Real-time processing of 50+ camera feeds', '100% privacy compliant (no facial recognition)'],
    testimonial: {
      quote: 'The insights we get from this platform have fundamentally changed how we design our physical stores.',
      author: 'Marcus Johnson',
      role: 'Head of Retail Operations'
    },
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80'
    ]
  },
  {
    id: 6,
    title: 'Secure Banking Portal',
    category: 'Web',
    image: 'https://images.unsplash.com/photo-1616077168079-7e09a677fb2c?w=800&q=80',
    tags: ['Vue.js', 'Cybersecurity'],
    fullDescription: 'A highly secure, enterprise-grade web portal for a regional bank, providing customers with safe access to their accounts and financial services.',
    challenge: 'Meeting stringent financial security regulations while delivering a modern, fast, and user-friendly web experience.',
    solution: 'Implemented a robust security framework including end-to-end encryption, biometric authentication support, and continuous threat monitoring, paired with a lightweight Vue.js frontend.',
    results: ['Passed all external security audits with zero critical findings', 'Customer satisfaction score improved by 30%', 'Reduced support tickets related to login issues by 50%'],
    testimonial: {
      quote: 'Their cybersecurity audit and implementation gave us the peace of mind we needed to scale globally.',
      author: 'Michael Chang',
      role: 'CEO, SecurePay'
    },
    gallery: [
      'https://plus.unsplash.com/premium_photo-1661301075857-63868ae88c00?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80'
    ]
  }
];
