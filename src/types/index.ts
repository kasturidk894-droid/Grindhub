export interface Reel {
  id: string;
  videoUrl: string;
  thumbnail: string;
  creator: string;
  title: string;
  description: string;
  courseId: string;
  category: 'business' | 'health' | 'finance' | 'tech' | 'mindset';
}

export interface Course {
  id: string;
  title: string;
  description: string;
  mentor: string;
  mentorHandle: string;
  category: string;
  duration: string;
  rating: number;
  image: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  isCompleted: boolean;
  practicalTask: string;
}

export interface Tweet {
  id: string;
  author: string;
  handle: string;
  content: string;
  timestamp: string;
  avatar: string;
}