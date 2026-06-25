export type UserRole = 'admin' | 'desain' | 'potong' | 'sablon' | 'jahit';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'COMPLETED';

export interface Task {
  id: string;
  orderId: string;
  role: UserRole;
  title: string;
  description: string;
  status: TaskStatus;
  assignedTo?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  deadline: string; // ISO date string
  description: string;
  tasks: Task[];
  createdAt: string;
  updatedAt: string;
}

export interface AuthContextType {
  user: User | null;
  currentUser: User | null;
  login: (user: User) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}