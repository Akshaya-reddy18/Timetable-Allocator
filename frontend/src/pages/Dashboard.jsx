import React from 'react';
import { 
  Users, 
  BookOpen, 
  GraduationCap, 
  CheckCircle2,
  ArrowRight,
  CalendarClock,
  AlertTriangle
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const StatCard = ({ title, value, icon: Icon, description }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">
        {title}
      </CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground">
        {description}
      </p>
    </CardContent>
  </Card>
);

export default function Dashboard() {
  const navigate = useNavigate();
  const { classes, faculty, subjects } = useAppContext();

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Overview of your academic scheduling status.
          </p>
        </div>
        <Button onClick={() => navigate('/setup')} className="gap-2">
          Create New Schedule <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Total Classes" 
          value={classes.length} 
          icon={GraduationCap} 
          description="Active sections configured"
        />
        <StatCard 
          title="Total Faculty" 
          value={faculty.length} 
          icon={Users} 
          description="Across departments"
        />
        <StatCard 
          title="Subjects" 
          value={subjects.length} 
          icon={BookOpen} 
          description="Theory and Lab courses"
        />
        <StatCard 
          title="Conflicts" 
          value="0" 
          icon={CheckCircle2} 
          description="Current schedule is valid"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest changes to the scheduling system.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {[
                { text: "Generated timetable for Class 3A", time: "2 mins ago", icon: CheckCircle2, color: "text-green-500" },
                { text: "Updated Faculty constraints for Prof. Sharma", time: "1 hour ago", icon: Users, color: "text-blue-500" },
                { text: "Added new subject 'Advanced AI' to Class 4B", time: "3 hours ago", icon: BookOpen, color: "text-purple-500" },
                { text: "Detected conflict in Lab Schedule", time: "Yesterday", icon: AlertTriangle, color: "text-orange-500" },
              ].map((item, i) => (
                <div key={i} className="flex items-center">
                  <item.icon className={`mr-4 h-4 w-4 ${item.color}`} />
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">{item.text}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks and configurations.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
             <Button variant="outline" className="w-full justify-start gap-2" onClick={() => navigate('/setup?tab=classes')}>
                <GraduationCap className="h-4 w-4" /> Manage Classes
             </Button>
             <Button variant="outline" className="w-full justify-start gap-2" onClick={() => navigate('/setup?tab=faculty')}>
                <Users className="h-4 w-4" /> Manage Faculty
             </Button>
             <Button variant="outline" className="w-full justify-start gap-2" onClick={() => navigate('/timetable')}>
                <CalendarClock className="h-4 w-4" /> View Master Schedule
             </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
