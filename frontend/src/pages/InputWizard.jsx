import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Trash2, 
  Save, 
  ArrowRight, 
  Check,
  AlertCircle
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

// Mock Data Store (In a real app, this would be Context or Redux)
const INITIAL_CLASSES = [
  { id: '3A', name: '3A', subjects: ['DBMS', 'CN', 'OS', 'Maths'] },
  { id: '3B', name: '3B', subjects: ['DBMS', 'CN', 'OS', 'Maths'] },
];

const INITIAL_FACULTY = [
  { id: 1, name: 'Prof. Ramesh', subject: 'DBMS', class: '3A', type: 'Theory', hours: 4 },
  { id: 2, name: 'Prof. Suresh', subject: 'CN', class: '3A', type: 'Theory', hours: 4 },
  { id: 3, name: 'Dr. Priya', subject: 'OS', class: '3A', type: 'Lab', hours: 3 },
];

export default function InputWizard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const currentTab = searchParams.get('tab') || 'classes';

  const [classes, setClasses] = useState(INITIAL_CLASSES);
  const [faculty, setFaculty] = useState(INITIAL_FACULTY);
  
  // Form States
  const [newClass, setNewClass] = useState('');
  const [newFaculty, setNewFaculty] = useState({ name: '', subject: '', class: '', type: 'Theory', hours: 4 });

  const handleTabChange = (value) => {
    setSearchParams({ tab: value });
  };

  const addClass = () => {
    if (!newClass) return;
    if (classes.find(c => c.name === newClass)) {
      toast.error("Class already exists");
      return;
    }
    setClasses([...classes, { id: newClass, name: newClass, subjects: [] }]);
    setNewClass('');
    toast.success(`Class ${newClass} added`);
  };

  const addFaculty = () => {
    if (!newFaculty.name || !newFaculty.subject || !newFaculty.class) {
      toast.error("Please fill all fields");
      return;
    }
    setFaculty([...faculty, { ...newFaculty, id: Date.now() }]);
    setNewFaculty({ name: '', subject: '', class: '', type: 'Theory', hours: 4 });
    toast.success("Faculty assigned successfully");
  };

  const removeFaculty = (id) => {
    setFaculty(faculty.filter(f => f.id !== id));
    toast.success("Faculty removed");
  };

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Configuration Wizard</h1>
        <p className="text-muted-foreground">
          Define your academic structure. The system uses this data to generate conflict-free timetables.
        </p>
      </div>

      <Tabs value={currentTab} onValueChange={handleTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
          <TabsTrigger value="classes">1. Classes</TabsTrigger>
          <TabsTrigger value="subjects">2. Subjects</TabsTrigger>
          <TabsTrigger value="faculty">3. Faculty</TabsTrigger>
        </TabsList>

        {/* CLASSES TAB */}
        <TabsContent value="classes" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Manage Classes</CardTitle>
              <CardDescription>Add the sections or classes for which you need timetables.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="class-name">Class Name</Label>
                  <Input 
                    id="class-name" 
                    placeholder="e.g. 3A, 4B, CSE-1" 
                    value={newClass}
                    onChange={(e) => setNewClass(e.target.value)}
                  />
                </div>
                <Button className="mt-auto" onClick={addClass}>
                  <Plus className="mr-2 h-4 w-4" /> Add Class
                </Button>
              </div>

              <div className="rounded-md border mt-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Class Name</TableHead>
                      <TableHead>Subjects Count</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {classes.map((c) => (
                      <TableRow key={c.id}>
                        <TableCell className="font-medium">{c.name}</TableCell>
                        <TableCell>{c.subjects.length} Subjects</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" className="text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                    {classes.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={3} className="text-center text-muted-foreground h-24">
                          No classes added yet.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end border-t bg-muted/50 px-6 py-4">
              <Button onClick={() => handleTabChange('subjects')}>
                Next: Configure Subjects <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* SUBJECTS TAB (Simplified for Prototype) */}
        <TabsContent value="subjects" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Subject Allocation</CardTitle>
              <CardDescription>Define which subjects are taught in each class.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-40 border-2 border-dashed rounded-lg bg-muted/10">
                <div className="text-center space-y-2">
                  <AlertCircle className="h-8 w-8 text-muted-foreground mx-auto" />
                  <p className="text-muted-foreground">
                    For this prototype, subjects are auto-inferred from Faculty assignments.
                  </p>
                  <Button variant="link" onClick={() => handleTabChange('faculty')}>
                    Go to Faculty Assignment
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* FACULTY TAB */}
        <TabsContent value="faculty" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Faculty Assignment</CardTitle>
              <CardDescription>Assign faculty to classes and subjects. This drives the schedule generation.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-5 items-end border p-4 rounded-lg bg-muted/20">
                <div className="space-y-2">
                  <Label>Faculty Name</Label>
                  <Input 
                    placeholder="Dr. Smith" 
                    value={newFaculty.name}
                    onChange={(e) => setNewFaculty({...newFaculty, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Subject</Label>
                  <Input 
                    placeholder="DBMS" 
                    value={newFaculty.subject}
                    onChange={(e) => setNewFaculty({...newFaculty, subject: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Class</Label>
                  <Select 
                    value={newFaculty.class} 
                    onValueChange={(val) => setNewFaculty({...newFaculty, class: val})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Class" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes.map(c => (
                        <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select 
                    value={newFaculty.type} 
                    onValueChange={(val) => setNewFaculty({...newFaculty, type: val})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Theory">Theory</SelectItem>
                      <SelectItem value="Lab">Lab</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={addFaculty}>
                  <Plus className="mr-2 h-4 w-4" /> Assign
                </Button>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Faculty</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Hours/Week</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {faculty.map((f) => (
                      <TableRow key={f.id}>
                        <TableCell className="font-medium">{f.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{f.subject}</Badge>
                        </TableCell>
                        <TableCell>{f.class}</TableCell>
                        <TableCell>
                          <Badge variant={f.type === 'Lab' ? 'secondary' : 'default'}>
                            {f.type}
                          </Badge>
                        </TableCell>
                        <TableCell>{f.hours}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" className="text-destructive" onClick={() => removeFaculty(f.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t bg-muted/50 px-6 py-4">
              <div className="text-sm text-muted-foreground">
                {faculty.length} assignments configured
              </div>
              <Button size="lg" onClick={() => navigate('/timetable')} className="bg-green-600 hover:bg-green-700 text-white">
                <Check className="mr-2 h-4 w-4" /> Generate Timetable
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
