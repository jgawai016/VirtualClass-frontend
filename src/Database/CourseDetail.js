import img1 from '../Images/java.jpg'
import img2 from '../Images/mern.jpg';
import img3 from '../Images/Finance.jpg';
import img4 from '../Images/DataScience.jpg';
import img5 from '../Images/DigitalMarketing.jpg';
import img6 from '../Images/GraphicDesign.jpg'

const CourseDetail = [
   {
  courseName: "Java Full Stack Development",
  category: "IT",
  image:img1,
  level: "Intermediate",
  durationInMonths: 6,
  fees: 45000,
  totalLectures: 120,
  language: "English",
  totalSeats: 50,
  startDate: "2026-03-01",
  syllabus: [
    { monthNumber: 1, title: "Core Java", topics: ["OOP", "Collections", "Exception Handling"] },
    { monthNumber: 2, title: "Advanced Java", topics: ["JDBC", "Servlet", "JSP"] },
    { monthNumber: 3, title: "Spring Boot", topics: ["REST API", "JPA", "Security"] },
    { monthNumber: 4, title: "React JS", topics: ["Hooks", "Routing", "Axios"] },
    { monthNumber: 5, title: "MySQL", topics: ["Joins", "Indexes", "Normalization"] },
    { monthNumber: 6, title: "Project", topics: ["Full Stack Deployment"] }
  ]
},
 {
  courseName: "MERN Stack Development",
  category: "IT",
  image:img2,
  level: "Intermediate",
  durationInMonths: 5,
  fees: 40000,
  totalLectures: 100,
  language: "English",
  totalSeats: 40,
  startDate: "2026-04-10",
  syllabus: [
    { monthNumber: 1, title: "HTML & CSS", topics: ["Flexbox", "Grid"] },
    { monthNumber: 2, title: "JavaScript", topics: ["ES6", "Promises"] },
    { monthNumber: 3, title: "React JS", topics: ["Hooks", "Context API"] },
    { monthNumber: 4, title: "Node & Express", topics: ["REST API", "JWT"] },
    { monthNumber: 5, title: "MongoDB", topics: ["Aggregation", "Atlas Deployment"] }
  ]
},
    {
  courseName: "Data Science & AI",
  category: "IT",
  level: "Advanced",
  image:img4,
  durationInMonths: 6,
  fees: 60000,
  totalLectures: 140,
  language: "English",
  totalSeats: 35,
  startDate: "2026-05-15",
  syllabus: [
    { monthNumber: 1, title: "Python", topics: ["NumPy", "Pandas"] },
    { monthNumber: 2, title: "Statistics", topics: ["Probability", "Hypothesis Testing"] },
    { monthNumber: 3, title: "Machine Learning", topics: ["Regression", "Classification"] },
    { monthNumber: 4, title: "Deep Learning", topics: ["Neural Networks", "TensorFlow"] },
    { monthNumber: 5, title: "NLP", topics: ["Text Processing", "Transformers"] },
    { monthNumber: 6, title: "Capstone Project", topics: ["AI Model Deployment"] }
  ]
},
{
  courseName: "Digital Marketing Mastery",
  category: "Non-IT",
  image:img5,
  level: "Beginner",
  durationInMonths: 3,
  fees: 25000,
  totalLectures: 60,
  language: "English",
  totalSeats: 60,
  startDate: "2026-03-20",
  syllabus: [
    { monthNumber: 1, title: "SEO", topics: ["On-page", "Off-page"] },
    { monthNumber: 2, title: "Social Media Marketing", topics: ["Instagram Ads", "Facebook Ads"] },
    { monthNumber: 3, title: "Google Ads & Analytics", topics: ["Campaign Setup", "Conversion Tracking"] }
  ]
},
{
  courseName: "Financial Accounting & GST",
  category: "Commerce",
  image:img3,
  level: "Beginner",
  durationInMonths: 4,
  fees: 22000,
  totalLectures: 70,
  language: "English / Marathi",
  totalSeats: 50,
  startDate: "2026-04-05",
  syllabus: [
    { monthNumber: 1, title: "Basic Accounting", topics: ["Journal Entries", "Ledger"] },
    { monthNumber: 2, title: "Tally ERP", topics: ["Company Creation", "Voucher Entry"] },
    { monthNumber: 3, title: "GST", topics: ["GST Filing", "Returns"] },
    { monthNumber: 4, title: "Income Tax Basics", topics: ["ITR Filing"] }
  ]
},
{
  courseName: "Professional Graphic Designing",
  category: "Creative",
  image:img6,
  level: "Beginner",
  durationInMonths: 3,
  fees: 30000,
  totalLectures: 75,
  language: "English",
  totalSeats: 30,
  startDate: "2026-03-25",
  syllabus: [
    { monthNumber: 1, title: "Photoshop", topics: ["Image Editing", "Color Correction"] },
    { monthNumber: 2, title: "Illustrator", topics: ["Vector Design", "Logo Design"] },
    { monthNumber: 3, title: "UI/UX Basics", topics: ["Figma", "Wireframing"] }
  ]
}
]

export default CourseDetail