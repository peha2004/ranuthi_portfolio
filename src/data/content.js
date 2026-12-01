// Edit this file to change the text on your portfolio.

export const profile = {
  name: 'Ranuthi',
  fullName: 'Ranuthi Pehansa',
  role: 'Software Engineering Undergraduate',
  email: 'ranuthi2004@gmail.com',
  location: 'Moratuwa, Sri Lanka',
  // Put your photo in the "public" folder and write its file name here.
  photo: 'photo.jpg',
  // Your CV: keep the PDF in the "public" folder and write its file name here.
  cv: 'Ranuthi_Pehansa_Peiris_CV.pdf',
  linkedin: 'https://www.linkedin.com/in/ranuthi-pehansa-peiris-23a8ba390',
  github: 'https://github.com/peha2004',
}

export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Skills' },
  { id: 'reel', label: 'Reel' },
  { id: 'contact', label: 'Contact' },
]

export const techs = [
  'Java',
  'JavaScript',
  'TypeScript',
  'Python',
  'React',
  'React Native',
  'Expo',
  'Spring Boot',
  'Node.js',
  'Express',
  'MongoDB',
  'MySQL',
  'Firebase',
  'Docker',
  'Tailwind CSS',
]

// Pieces of the About statement. grad: true paints the words with the gradient.
export const aboutParts = [
  {
    text: 'I am a software engineering undergraduate who builds full-stack and mobile apps with the MERN stack, React Native and Java Spring Boot. I design the REST APIs and the database, add JWT authentication, and ',
  },
  { text: 'deploy complete apps end to end', grad: true },
  { text: ', often on my own.' },
]

// kind: bars | grid | phone | plot (animated preview drawn on a canvas)
// link: GitHub repository, shown as a "View on GitHub" button
export const projects = [
  {
    kicker: 'Full-stack · Web',
    title: 'DineFlow',
    desc: 'A restaurant table reservation platform with a four-step booking wizard, QR-code check-in and a JWT-secured admin dashboard with charts. USER and ADMIN roles give guests instant confirmation. Frontend on Vercel, backend on Render, database on MongoDB Atlas.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    kind: 'grid',
    hue: 172,
    seed: 3.4,
    link: 'https://github.com/peha2004/dineflow_frontend',
  },
  {
    kicker: 'Full-stack · Java',
    title: 'Smart Recipe & Meal Planning',
    desc: 'A web app for recipe management and personalised meal planning. RESTful APIs cover recipes, users, meal plans and grocery lists, secured with Spring Security and JWT. It adds pantry tracking, calorie and BMI tools, and an AI chatbot that guides users.',
    tags: ['Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'MySQL', 'JWT'],
    kind: 'plot',
    hue: 255,
    seed: 6.8,
    link: 'https://github.com/peha2004/Smart_Recipe_and_Meal_Planning_Project_Spring_Boot',
  },
  {
    kicker: 'Mobile · Expo',
    title: 'HydroTrack',
    desc: 'A hydration tracking app with a habit tracker, a weekly calendar and a daily goal calculator powered by Gemini AI, with a local fallback. It adds weather from the Open-Meteo API and scheduled notifications, and ships as an APK through EAS Build.',
    tags: ['React Native', 'Expo Router', 'TypeScript', 'Firebase', 'Context API'],
    kind: 'phone',
    hue: 215,
    seed: 5.1,
    link: 'https://github.com/peha2004/HydroTrack',
  },
  {
    kicker: 'Microservices · In progress',
    title: 'Smart Parking System',
    desc: 'A cloud-native microservice system for real-time parking search, reservation and payment. It is built around Eureka service discovery, a Spring Cloud Config server and an API Gateway.',
    tags: ['Spring Boot', 'Spring Cloud', 'Eureka', 'API Gateway', 'MySQL', 'JWT'],
    kind: 'bars',
    hue: 190,
    seed: 1.7,
    link: 'https://github.com/peha2004/SPMS-Microservices',
  },
  {
    kicker: 'Desktop · JavaFX',
    title: 'Gym Management System',
    desc: 'A desktop gym management application in JavaFX. A layered architecture keeps data access, business logic and transfer objects in separate layers.',
    tags: ['Java', 'JavaFX', 'MySQL', 'DAO / BO / DTO'],
    kind: 'grid',
    hue: 150,
    seed: 2.2,
    link: 'https://github.com/peha2004/gym-system-Layered-Project-',
  },
  {
    kicker: 'Desktop · Hibernate',
    title: 'Elite Driving School',
    desc: 'A desktop management system for a driving school, using Hibernate ORM against a MySQL database.',
    tags: ['Java', 'Hibernate', 'MySQL'],
    kind: 'bars',
    hue: 232,
    seed: 4.4,
    link: 'https://github.com/peha2004/elite-driving-school-management-system',
  },
]

// Skills, grouped like your CV
export const stackGroups = [
  { kicker: 'Languages', title: 'Code', items: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML', 'CSS'] },
  {
    kicker: 'Server side',
    title: 'Backend',
    items: ['Spring Boot', 'Spring Data JPA', 'Spring Security', 'REST APIs', 'Node.js', 'Express.js'],
  },
  {
    kicker: 'Interfaces',
    title: 'Frontend & mobile',
    items: ['React', 'React Native', 'Expo', 'JavaFX', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3'],
  },
  { kicker: 'Storage', title: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Firebase'] },
  {
    kicker: 'Workflow',
    title: 'Tools',
    items: ['Git', 'GitHub', 'Maven', 'Docker', 'VS Code', 'IntelliJ IDEA', 'Postman', 'Figma'],
  },
  { kicker: 'Foundations', title: 'Concepts', items: ['OOP', 'REST', 'JWT', 'CRUD', 'DBMS'] },
  {
    kicker: 'Design',
    title: 'Architecture',
    items: ['MVC', 'Layered', 'Client-Server', 'Microservice'],
  },
  {
    kicker: 'Teamwork',
    title: 'Process & soft skills',
    items: ['Agile', 'Scrum', 'Waterfall', 'Analytical thinking', 'Adaptability'],
  },
]

// Words shown one by one in the showreel
export const reelWords = ['JAVA', 'REACT', 'SPRING', 'EXPO', 'MONGO', 'DOCKER']
