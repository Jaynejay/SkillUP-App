import axios from "axios";
import {
  LoginData,
  RegisterData,
  User,
  CoursesAPIResponse,
  Course,
} from "../types";
import { storeRegisteredUser, validateLocalUser } from "../utils/storage";

const API_BASE_URL = "https://dummyjson.com";

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = null; // Will be managed by Redux
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Auth API endpoints
export const authAPI = {
  login: async (
    credentials: LoginData
  ): Promise<{ user: User; token: string }> => {
    try {
      // First, check if user exists in local storage (registered users)
      const localUser = await validateLocalUser(
        credentials.username,
        credentials.password
      );

      if (localUser) {
        // User found in local storage
        const token = `local-token-${Date.now()}`; // Generate a simple token
        return {
          user: {
            id: localUser.id,
            username: localUser.username,
            email: localUser.email,
            firstName: localUser.firstName,
            lastName: localUser.lastName,
            gender: localUser.gender,
            image: localUser.image,
          },
          token,
        };
      }

      // If not found locally, try DummyJSON API (for testing with demo users)
      const response = await api.post("/auth/login", credentials);
      const { id, username, email, firstName, lastName, gender, image, token } =
        response.data;

      return {
        user: {
          id,
          username,
          email,
          firstName,
          lastName,
          gender,
          image,
        },
        token,
      };
    } catch (error: any) {
      throw new Error("Invalid credentials");
    }
  },

  register: async (userData: RegisterData): Promise<User> => {
    try {
      // Generate a unique ID
      const id = Date.now();

      // Store user locally
      await storeRegisteredUser({ ...userData, id });

      return {
        id,
        username: userData.username,
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        gender: "male",
        image: `https://robohash.org/${userData.username}`,
      };
    } catch (error: any) {
      throw new Error(error.message || "Registration failed");
    }
  },
};

// Courses API endpoints
export const coursesAPI = {
  fetchCourses: async (limit: number = 20): Promise<Course[]> => {
    try {
      // Mock course data since we want educational courses, not products
      const mockCourses: Course[] = [
        {
          id: 1,
          title: "Complete Web Development Bootcamp",
          description: "Learn HTML, CSS, JavaScript, React, Node.js, and more. Build 15+ projects and become a full-stack web developer.",
          price: 89.99,
          discountPercentage: 75,
          rating: 4.8,
          duration: "12 weeks",
          level: "Beginner to Advanced",
          instructor: "Angela Yu",
          category: "Web Development",
          thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=300&fit=crop",
          images: ["https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=300&fit=crop"],
          status: "Popular",
          enrolledStudents: 45632,
          certificate: true
        },
        {
          id: 2,
          title: "Machine Learning A-Z",
          description: "Master Machine Learning on Python & R. Learn to create algorithms, neural networks, and make accurate predictions.",
          price: 129.99,
          discountPercentage: 85,
          rating: 4.9,
          duration: "16 weeks",
          level: "Intermediate",
          instructor: "Kirill Eremenko",
          category: "Artificial Intelligence",
          thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=500&h=300&fit=crop",
          images: ["https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=500&h=300&fit=crop"],
          status: "Featured",
          enrolledStudents: 28954,
          certificate: true
        },
        {
          id: 3,
          title: "React Native - The Practical Guide",
          description: "Build native mobile apps with React Native. Learn to develop for both iOS and Android with a single codebase.",
          price: 94.99,
          discountPercentage: 70,
          rating: 4.7,
          duration: "10 weeks",
          level: "Intermediate",
          instructor: "Maximilian Schwarzmüller",
          category: "Mobile App Development",
          thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&h=300&fit=crop",
          images: ["https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&h=300&fit=crop"],
          status: "New",
          enrolledStudents: 15743,
          certificate: true
        },
        {
          id: 4,
          title: "Ethical Hacking and Cyber Security",
          description: "Learn ethical hacking, penetration testing, and cybersecurity fundamentals. Protect systems from cyber threats.",
          price: 109.99,
          discountPercentage: 80,
          rating: 4.6,
          duration: "14 weeks",
          level: "Advanced",
          instructor: "Zaid Sabih",
          category: "Cyber Security",
          thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500&h=300&fit=crop",
          images: ["https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500&h=300&fit=crop"],
          status: "Popular",
          enrolledStudents: 32187,
          certificate: true
        },
        {
          id: 5,
          title: "Data Science and Analytics Masterclass",
          description: "Master data science with Python, SQL, Tableau, and Excel. Learn statistics, data visualization, and analytics.",
          price: 119.99,
          discountPercentage: 75,
          rating: 4.8,
          duration: "18 weeks",
          level: "Beginner to Advanced",
          instructor: "Jose Portilla",
          category: "Data Science",
          thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
          images: ["https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop"],
          status: "Featured",
          enrolledStudents: 41925,
          certificate: true
        },
        {
          id: 6,
          title: "DevOps Engineering Complete Course",
          description: "Learn DevOps tools and practices: Docker, Kubernetes, Jenkins, AWS, and CI/CD pipelines for modern development.",
          price: 99.99,
          discountPercentage: 65,
          rating: 4.7,
          duration: "12 weeks",
          level: "Intermediate",
          instructor: "Mumshad Mannambeth",
          category: "DevOps",
          thumbnail: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=500&h=300&fit=crop",
          images: ["https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=500&h=300&fit=crop"],
          status: "Active",
          enrolledStudents: 19684,
          certificate: true
        },
        {
          id: 7,
          title: "Cloud Computing with AWS",
          description: "Master Amazon Web Services (AWS) from basics to advanced. Learn cloud architecture, deployment, and management.",
          price: 134.99,
          discountPercentage: 78,
          rating: 4.9,
          duration: "16 weeks",
          level: "Intermediate to Advanced",
          instructor: "Stephane Maarek",
          category: "Cloud Computing",
          thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&h=300&fit=crop",
          images: ["https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&h=300&fit=crop"],
          status: "Popular",
          enrolledStudents: 38472,
          certificate: true
        },
        {
          id: 8,
          title: "UI/UX Design Complete Course",
          description: "Learn user interface and user experience design. Master Figma, design principles, and create stunning digital experiences.",
          price: 79.99,
          discountPercentage: 60,
          rating: 4.6,
          duration: "8 weeks",
          level: "Beginner",
          instructor: "Daniel Schifano",
          category: "Design",
          thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop",
          images: ["https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop"],
          status: "New",
          enrolledStudents: 12956,
          certificate: true
        },
        {
          id: 9,
          title: "Blockchain and Cryptocurrency Fundamentals",
          description: "Understand blockchain technology, cryptocurrencies, smart contracts, and decentralized applications (DApps).",
          price: 149.99,
          discountPercentage: 82,
          rating: 4.5,
          duration: "10 weeks",
          level: "Intermediate",
          instructor: "Ivan Liljeqvist",
          category: "Blockchain",
          thumbnail: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500&h=300&fit=crop",
          images: ["https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500&h=300&fit=crop"],
          status: "Featured",
          enrolledStudents: 22847,
          certificate: true
        },
        {
          id: 10,
          title: "Digital Marketing Masterclass",
          description: "Learn SEO, social media marketing, Google Ads, email marketing, and content strategy for digital success.",
          price: 89.99,
          discountPercentage: 70,
          rating: 4.7,
          duration: "12 weeks",
          level: "Beginner to Intermediate",
          instructor: "Phil Ebiner",
          category: "Digital Marketing",
          thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
          images: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop"],
          status: "Popular",
          enrolledStudents: 35621,
          certificate: true
        }
      ];

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      // Return limited courses based on the limit parameter
      return mockCourses.slice(0, limit);
    } catch (error: any) {
      throw new Error("Failed to fetch courses");
    }
  },
};

export default api;
