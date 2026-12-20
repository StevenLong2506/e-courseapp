import axios from "axios";

const  BASE_URL = 'https://ecourseapis.onrender.com/';
export const endpoints = {
    'categories' :'/categories/',
    'courses': '/courses/',
    'lessons': (courseId) => `/courses/${courseId}/lessons/`,
    'lessons-detail': (lessonId) => `/lessons/${lessonId}/`,
    'comments': (lessonId) => `/lessons/${lessonId}/comments/`,
} 
export default axios.create({
    baseURL:BASE_URL,
});