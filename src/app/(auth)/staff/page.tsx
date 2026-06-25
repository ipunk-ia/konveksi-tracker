'use client';

import { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, CheckCircle2, Circle, Loader2 } from 'lucide-react';
import { differenceInDays, parseISO, format } from 'date-fns';
import { useAuth } from '@/lib/auth-context';
import { getTasksByRole, getOrderById, updateTaskStatus } from '@/lib/mock-data';
import { Task, Order, TaskStatus } from '@/lib/types';

interface GroupedTask extends Task {
  order: Order | undefined;
  deadlineBadge: string;
  badgeColor: string;
}

export default function StaffDashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<GroupedTask[]>([]);

  useEffect(() => {
    if (!user) return;
    const role = user.role;
    const fetchedTasks = getTasksByRole(role);
    const enriched: GroupedTask[] = fetchedTasks.map((task) => {
      const order = getOrderById(task.orderId);
      const deadline = order?.deadline ? parseISO(order.deadline) : null;
      const now = new Date();
      let badgeColor = 'bg-green-500 hover:bg-green-600 text-white';
      if (deadline) {
        const diff = differenceInDays(deadline, now);
        if (diff <= 1) badgeColor = 'bg-red-500 hover:bg-red-600 text-white';
        else if (diff <= 3) badgeColor = 'bg-yellow-500 hover:bg-yellow-600 text-black';
      }
      const deadlineBadge = deadline ? format(deadline, 'dd MMM yyyy') : 'N/A';
      return { ...task, order, deadlineBadge, badgeColor };
    });
    // sort by deadline urgency (earliest first)
    enriched.sort((a, b) => {
      const aDate = a.order?.deadline ? parseISO(a.order.deadline) : new Date(8640000000000000);
      const bDate = b.order?.deadline ? parseISO(b.order.deadline) : new Date(8640000000000000);
      return aDate.getTime() - bDate.getTime();
    });
    setTasks(enriched);
  }, [user]);

  const toggleStatus = (taskId: string) => {
    setTasks((prev) => {
      return prev.map((t) => {
        if (t.id !== taskId) return t;
        let newStatus = t.status;
        if (t.status === 'TODO') newStatus = 'IN_PROGRESS';
        else if (t.status === 'IN_PROGRESS') newStatus = 'COMPLETED';
        // Update mock data storage
        updateTaskStatus(taskId, newStatus as any);
        return { ...t, status: newStatus };
      });
    });
  };

  const statusColors: Record<string, string> = {
    TODO: 'bg-zinc-700 hover:bg-zinc-600 text-zinc-100',
    IN_PROGRESS: 'bg-blue-600 hover:bg-blue-700 text-white',
    COMPLETED: 'bg-green-600 hover:bg-green-700 text-white',
  };

  return (
    <div className="mx-auto max-w-7xl p-4">
      <div className="mb-6 flex items-center gap-2">
        <Clock className="w-6 h-6 text-zinc-400" />
        <h1 className="text-2xl font-semibold text-zinc-100">Tasks - {user?.role.toUpperCase()}</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
        {tasks.map((task) => (
          <Card key={task.id} className="bg-zinc-900 border-zinc-800 text-zinc-200 shadow-sm flex flex-col">
            <CardHeader className="flex flex-col space-y-2 pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg font-medium">
                  {task.order?.orderNumber} - {task.order?.customerName}
                </CardTitle>
                <Badge className={`${task.badgeColor} text-xs ml-2 flex-shrink-0`}>{task.deadlineBadge}</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col flex-1">
              <h3 className="font-medium text-white mb-1">{task.title}</h3>
              <p className="text-sm text-zinc-400 mb-6 flex-1">{task.description}</p>
              <Button
                className={`w-full py-6 text-md font-medium transition-colors ${statusColors[task.status]}`}
                onClick={() => toggleStatus(task.id)}
                disabled={task.status === 'COMPLETED'}
              >
                {task.status === 'TODO' && <><Circle className="mr-2 h-5 w-5" /> TODO</>}
                {task.status === 'IN_PROGRESS' && <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> IN PROGRESS</>}
                {task.status === 'COMPLETED' && <><CheckCircle2 className="mr-2 h-5 w-5" /> COMPLETED</>}
              </Button>
            </CardContent>
          </Card>
        ))}
        {tasks.length === 0 && (
          <div className="text-zinc-500 py-10 col-span-full text-center">
            No tasks found.
          </div>
        )}
      </div>
    </div>
  );
}