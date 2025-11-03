import { Task } from '@/types/task';

export const mockTasks: Task[] = [
  // To Do
  {
    id: '1',
    title: 'Design landing page mockup',
    description: 'Create wireframes and high-fidelity mockups for the new landing page',
    priority: 'High',
    dueDate: '2025-11-10',
    status: 'To Do',
    createdAt: '2025-11-01T10:00:00Z',
  },
  {
    id: '2',
    title: 'Write API documentation',
    description: 'Document all REST API endpoints with examples and response schemas',
    priority: 'Medium',
    dueDate: '2025-11-12',
    status: 'To Do',
    createdAt: '2025-11-01T11:00:00Z',
  },
  {
    id: '3',
    title: 'Set up CI/CD pipeline',
    description: 'Configure automated testing and deployment workflows',
    priority: 'Low',
    status: 'To Do',
    createdAt: '2025-11-02T09:00:00Z',
  },
  // In Progress
  {
    id: '4',
    title: 'Implement user authentication',
    description: 'Add JWT-based authentication with login and registration flows',
    priority: 'High',
    dueDate: '2025-11-08',
    status: 'In Progress',
    createdAt: '2025-10-28T14:00:00Z',
  },
  {
    id: '5',
    title: 'Set up database schema',
    description: 'Design and implement PostgreSQL database schema for user data',
    priority: 'Medium',
    dueDate: '2025-11-09',
    status: 'In Progress',
    createdAt: '2025-10-29T10:00:00Z',
  },
  {
    id: '6',
    title: 'Create responsive navigation',
    description: 'Build mobile-friendly navigation menu with hamburger icon',
    priority: 'Medium',
    status: 'In Progress',
    createdAt: '2025-10-30T15:00:00Z',
  },
  // Review
  {
    id: '7',
    title: 'Code review for payment module',
    description: 'Review and test the new Stripe payment integration',
    priority: 'High',
    dueDate: '2025-11-06',
    status: 'Review',
    createdAt: '2025-10-25T11:00:00Z',
  },
  {
    id: '8',
    title: 'Update user profile UI',
    description: 'Refine the user profile page based on design feedback',
    priority: 'Low',
    status: 'Review',
    createdAt: '2025-10-26T13:00:00Z',
  },
  // Done
  {
    id: '9',
    title: 'Project kickoff meeting',
    description: 'Initial meeting with stakeholders to define project scope',
    priority: 'Low',
    status: 'Done',
    createdAt: '2025-10-20T09:00:00Z',
  },
  {
    id: '10',
    title: 'Setup development environment',
    description: 'Install required tools and configure local development setup',
    priority: 'Medium',
    status: 'Done',
    createdAt: '2025-10-21T10:00:00Z',
  },
];
