import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const tasks = [
  { id: "#1", dueDate: "25th May, 2024", priority: "High", status: "In Progress", reviewer: "Sun, 25th May, 2024" },
  { id: "#2", dueDate: "25th May, 2024", priority: "Low", status: "Completed", reviewer: "Sun, 25th May, 2024" },
  { id: "#3", dueDate: "25th May, 2024", priority: "Medium", status: "Pending", reviewer: "Sun, 25th May, 2024" },
  { id: "#4", dueDate: "25th May, 2024", priority: "High", status: "In Progress", reviewer: "Sun, 25th May, 2024" },
];

const Tasks = () => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Today's Task</CardTitle>
        <Button variant="link" className="text-brand-blue">View all</Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Task ID</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Reviewer</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell className="font-medium">{task.id}</TableCell>
                  <TableCell>{task.dueDate}</TableCell>
                  <TableCell>
                    <Badge variant={
                      task.priority === 'High' ? 'destructive' : task.priority === 'Medium' ? 'secondary' : 'outline'
                    }>
                      {task.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>{task.status}</TableCell>
                  <TableCell>{task.reviewer}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default Tasks;