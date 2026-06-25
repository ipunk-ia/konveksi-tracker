import { Order, Task, TaskStatus, User, UserRole } from './types';

const now = new Date();
const today = now.toISOString().split('T')[0];

const twoDaysFromNow = new Date(now);
twoDaysFromNow.setDate(now.getDate() + 2);

const fourDaysFromNow = new Date(now);
fourDaysFromNow.setDate(now.getDate() + 4);

const weekFromNow = new Date(now);
weekFromNow.setDate(now.getDate() + 7);

const yesterday = new Date(now);
yesterday.setDate(now.getDate() - 1);

export const mockUsers: User[] = [
  { id: 'u1', name: 'Admin User', email: 'admin@konveksi.com', role: 'admin' },
  { id: 'u2', name: 'Desainer 1', email: 'desain@konveksi.com', role: 'desain' },
  { id: 'u3', name: 'Pemotong 1', email: 'potong@konveksi.com', role: 'potong' },
  { id: 'u4', name: 'Penyablon 1', email: 'sablon@konveksi.com', role: 'sablon' },
  { id: 'u5', name: 'Penjahit 1', email: 'jahit@konveksi.com', role: 'jahit' },
];

export const mockOrders: Order[] = [
  {
    id: 'ord-001',
    orderNumber: 'SPK-001',
    customerName: 'PT Maju Jaya',
    deadline: twoDaysFromNow.toISOString(),
    description: 'Kaos polos lengan pendek, 500 pcs, bahan cotton combed 30s',
    tasks: [
      { id: 'task-001', orderId: 'ord-001', role: 'desain', title: 'Desain motif kaos', description: 'Buat motif batik modern untuk kaos', status: 'IN_PROGRESS' },
      { id: 'task-002', orderId: 'ord-001', role: 'potong', title: 'Pola dan potong kain', description: 'Pola S, M, L, XL masing-masing 125 pcs', status: 'TODO' },
      { id: 'task-003', orderId: 'ord-001', role: 'sablon', title: 'Sablon motif', description: 'Sablon 1 warna di bagian depan', status: 'TODO' },
      { id: 'task-004', orderId: 'ord-001', role: 'jahit', title: 'Jahit kaos', description: 'Jahit badan, lengan, dan obras', status: 'TODO' },
    ],
    createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: now.toISOString(),
  },
  {
    id: 'ord-002',
    orderNumber: 'SPK-002',
    customerName: 'Toko Serba Ada',
    deadline: fourDaysFromNow.toISOString(),
    description: 'Jaket hoodie 200 pcs, bahan fleece',
    tasks: [
      { id: 'task-005', orderId: 'ord-002', role: 'desain', title: 'Desain grafis hoodie', description: 'Desain logo di hoodie', status: 'COMPLETED' },
      { id: 'task-006', orderId: 'ord-002', role: 'potong', title: 'Potong pola hoodie', description: 'Pola L dan XL', status: 'IN_PROGRESS' },
      { id: 'task-007', orderId: 'ord-002', role: 'sablon', title: 'Sablon logo', description: 'Sablon 2 warna di bagian belakang', status: 'TODO' },
      { id: 'task-008', orderId: 'ord-002', role: 'jahit', title: 'Jahit hoodie', description: 'Jahit lengkap dengan hood dan kantong', status: 'TODO' },
    ],
    createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: now.toISOString(),
  },
  {
    id: 'ord-003',
    orderNumber: 'SPK-003',
    customerName: 'CV Karya Mandiri',
    deadline: yesterday.toISOString(),
    description: 'Kemeja batik 300 pcs',
    tasks: [
      { id: 'task-009', orderId: 'ord-003', role: 'desain', title: 'Desain motif kemeja', description: 'Batik kombinasi', status: 'COMPLETED' },
      { id: 'task-010', orderId: 'ord-003', role: 'potong', title: 'Potong pola kemeja', description: 'Pola M, L, XL', status: 'COMPLETED' },
      { id: 'task-011', orderId: 'ord-003', role: 'sablon', title: 'Sablon motif', description: 'Sablon full pattern', status: 'IN_PROGRESS' },
      { id: 'task-012', orderId: 'ord-003', role: 'jahit', title: 'Jahit kemeja', description: 'Jahit lengkap dengan kancing', status: 'TODO' },
    ],
    createdAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: now.toISOString(),
  },
  {
    id: 'ord-004',
    orderNumber: 'SPK-004',
    customerName: 'Distro Jogja',
    deadline: weekFromNow.toISOString(),
    description: 'T-shirt premium 1000 pcs',
    tasks: [
      { id: 'task-013', orderId: 'ord-004', role: 'desain', title: 'Desain T-shirt', description: 'Desain minimalis 3 varian', status: 'TODO' },
      { id: 'task-014', orderId: 'ord-004', role: 'potong', title: 'Potong pola T-shirt', description: 'All size S-XXL', status: 'TODO' },
      { id: 'task-015', orderId: 'ord-004', role: 'sablon', title: 'Sablon T-shirt', description: '1 warna depan, 1 warna belakang', status: 'TODO' },
      { id: 'task-016', orderId: 'ord-004', role: 'jahit', title: 'Jahit T-shirt', description: 'Standar jahit kaos', status: 'TODO' },
    ],
    createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: now.toISOString(),
  },
];

export function getUsers(): User[] {
  return mockUsers;
}

export function getTasksByRole(role: UserRole): Task[] {
  return mockOrders.flatMap(order => order.tasks.filter(task => task.role === role));
}

export function getTasksByOrder(orderId: string): Task[] {
  const order = mockOrders.find(o => o.id === orderId);
  return order?.tasks ?? [];
}

export function getOrderById(orderId: string): Order | undefined {
  return mockOrders.find(o => o.id === orderId);
}

export function getOrdersByDeadline(): Order[] {
  return [...mockOrders].sort(
    (a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
  );
}

export function updateTaskStatus(taskId: string, newStatus: TaskStatus): Task | undefined {
  for (const order of mockOrders) {
    const task = order.tasks.find(t => t.id === taskId);
    if (task) {
      task.status = newStatus;
      order.updatedAt = new Date().toISOString();
      return { ...task };
    }
  }
  return undefined;
}

export function getNextOrderNumber(): string {
  const maxNum = mockOrders.reduce((max, o) => {
    const num = parseInt(o.orderNumber.replace('SPK-', ''), 10);
    return num > max ? num : max;
  }, 0);
  return `SPK-${String(maxNum + 1).padStart(3, '0')}`;
}

export function createOrder(
  orderNumber: string,
  customerName: string,
  deadline: string,
  description: string,
  roleTasks: { role: UserRole; title: string }[]
): Order {
  const orderId = `ord-${String(mockOrders.length + 1).padStart(3, '0')}`;
  const tasks: Task[] = roleTasks.map((rt, idx) => ({
    id: `task-${String(mockOrders.reduce((sum, o) => sum + o.tasks.length, 0) + idx + 1).padStart(3, '0')}`,
    orderId,
    role: rt.role,
    title: rt.title,
    description: `Task untuk ${rt.role}`,
    status: 'TODO' as TaskStatus,
  }));
  const order: Order = {
    id: orderId,
    orderNumber,
    customerName,
    deadline,
    description,
    tasks,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  mockOrders.push(order);
  return order;
}

export function getCurrentUser(): User | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem('konveksi_user');
  if (stored) {
    try {
      return JSON.parse(stored) as User;
    } catch {
      return null;
    }
  }
  return null;
}

export function setCurrentUser(user: User): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('konveksi_user', JSON.stringify(user));
  }
}

export function clearCurrentUser(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('konveksi_user');
  }
}
