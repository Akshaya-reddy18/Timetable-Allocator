import React, { useState, useEffect } from 'react';
import { 
  Download, 
  RefreshCw, 
  Filter, 
  AlertTriangle,
  CheckCircle,
  User,
  GraduationCap
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

// --- MOCK LOGIC & DATA ---
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const PERIODS = ['P1', 'P2', 'P3', 'BREAK', 'P4', 'P5', 'P6'];

// Helper to generate a consistent color for a subject
const getSubjectColor = (subject) => {
  const colors = [
    'bg-blue-100 text-blue-800 border-blue-200',
    'bg-green-100 text-green-800 border-green-200',
    'bg-purple-100 text-purple-800 border-purple-200',
    'bg-orange-100 text-orange-800 border-orange-200',
    'bg-pink-100 text-pink-800 border-pink-200',
    'bg-teal-100 text-teal-800 border-teal-200',
  ];
  let hash = 0;
  for (let i = 0; i < subject.length; i++) {
    hash = subject.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

const TimetableGrid = ({ data, type = 'class' }) => {
  if (!data) return <div className="p-8 text-center text-muted-foreground">No data available</div>;

  return (
    <div className="rounded-md border overflow-hidden">
      <div className="grid grid-cols-8 bg-muted/50 border-b divide-x">
        <div className="p-3 font-semibold text-sm text-center flex items-center justify-center bg-muted">Day</div>
        {PERIODS.map((p, i) => (
          <div key={i} className={`p-3 font-semibold text-sm text-center ${p === 'BREAK' ? 'bg-yellow-50/50 text-yellow-700' : ''}`}>
            {p}
          </div>
        ))}
      </div>
      {DAYS.map((day) => (
        <div key={day} className="grid grid-cols-8 divide-x border-b last:border-0 hover:bg-muted/5 transition-colors">
          <div className="p-3 font-medium text-sm flex items-center justify-center bg-muted/10">{day}</div>
          {PERIODS.map((period, i) => {
            if (period === 'BREAK') {
              return <div key={i} className="bg-yellow-50/30 flex items-center justify-center text-xs font-bold text-yellow-600/50 tracking-widest rotate-90 md:rotate-0">LUNCH</div>;
            }
            
            const slot = data[day]?.[period];
            
            return (
              <div key={i} className="p-2 min-h-[80px] flex flex-col justify-center">
                {slot ? (
                  <div className={`rounded-md border p-2 text-xs shadow-sm transition-all hover:scale-105 cursor-pointer ${getSubjectColor(slot.subject)}`}>
                    <div className="font-bold truncate">{slot.subject}</div>
                    <div className="mt-1 opacity-80 truncate">
                      {type === 'class' ? slot.faculty : slot.class}
                    </div>
                    {slot.type === 'Lab' && (
                      <Badge variant="secondary" className="mt-1 h-4 text-[10px] px-1 bg-white/50">LAB</Badge>
                    )}
                  </div>
                ) : (
                  <div className="h-full w-full rounded border border-dashed border-muted-foreground/20 flex items-center justify-center">
                    <span className="text-xs text-muted-foreground/30">FREE</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default function TimetableView() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedClass, setSelectedClass] = useState('3A');
  const [selectedFaculty, setSelectedFaculty] = useState('Prof. Ramesh');
  const [viewMode, setViewMode] = useState('class'); // 'class' or 'faculty'

  // Mock Data State
  const [timetableData, setTimetableData] = useState(null);

  const generateSchedule = () => {
    setIsGenerating(true);
    // Simulate algorithmic delay
    setTimeout(() => {
      setIsGenerating(false);
      setTimetableData(MOCK_GENERATED_DATA);
      toast.success("Timetable generated successfully!", {
        description: "0 conflicts detected. Optimization score: 98/100"
      });
    }, 2000);
  };

  // Auto-generate on load for prototype feel
  useEffect(() => {
    if (!timetableData) generateSchedule();
  }, []);

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Master Schedule</h1>
          <p className="text-muted-foreground">
            View and manage generated timetables.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={generateSchedule} disabled={isGenerating}>
            <RefreshCw className={`mr-2 h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
            {isGenerating ? 'Optimizing...' : 'Regenerate'}
          </Button>
          <Button variant="default" className="bg-primary">
            <Download className="mr-2 h-4 w-4" /> Export PDF
          </Button>
        </div>
      </div>

      {/* Control Bar */}
      <Card className="bg-muted/30">
        <CardContent className="p-4 flex flex-col md:flex-row gap-4 items-center">
          <div className="flex items-center gap-2 bg-background p-1 rounded-lg border">
            <Button 
              variant={viewMode === 'class' ? 'secondary' : 'ghost'} 
              size="sm"
              onClick={() => setViewMode('class')}
              className="gap-2"
            >
              <GraduationCap className="h-4 w-4" /> Class View
            </Button>
            <Button 
              variant={viewMode === 'faculty' ? 'secondary' : 'ghost'} 
              size="sm"
              onClick={() => setViewMode('faculty')}
              className="gap-2"
            >
              <User className="h-4 w-4" /> Faculty View
            </Button>
          </div>

          <div className="h-6 w-px bg-border hidden md:block" />

          <div className="flex-1 w-full md:w-auto flex items-center gap-4">
            <span className="text-sm font-medium whitespace-nowrap">
              Select {viewMode === 'class' ? 'Class' : 'Faculty'}:
            </span>
            <Select 
              value={viewMode === 'class' ? selectedClass : selectedFaculty}
              onValueChange={viewMode === 'class' ? setSelectedClass : setSelectedFaculty}
            >
              <SelectTrigger className="w-[200px] bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {viewMode === 'class' ? (
                  <>
                    <SelectItem value="3A">Class 3A</SelectItem>
                    <SelectItem value="3B">Class 3B</SelectItem>
                  </>
                ) : (
                  <>
                    <SelectItem value="Prof. Ramesh">Prof. Ramesh</SelectItem>
                    <SelectItem value="Prof. Suresh">Prof. Suresh</SelectItem>
                  </>
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="ml-auto flex items-center gap-2 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-200">
            <CheckCircle className="h-4 w-4" />
            <span className="font-medium">Status: Optimal</span>
          </div>
        </CardContent>
      </Card>

      {/* Main Grid */}
      <Card className="min-h-[500px]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {viewMode === 'class' ? selectedClass : selectedFaculty} Timetable
            <Badge variant="outline" className="ml-2 font-normal">
              Weekly View
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isGenerating ? (
            <div className="h-[400px] flex flex-col items-center justify-center gap-4">
              <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
              <p className="text-muted-foreground animate-pulse">Running constraint solver...</p>
            </div>
          ) : (
            <TimetableGrid 
              data={timetableData?.[viewMode === 'class' ? 'classes' : 'faculty']?.[viewMode === 'class' ? selectedClass : selectedFaculty]} 
              type={viewMode}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// --- MOCK DATA ---
const MOCK_GENERATED_DATA = {
  classes: {
    '3A': {
      Mon: { P1: { subject: 'DBMS', faculty: 'Prof. Ramesh', type: 'Theory' }, P2: { subject: 'CN', faculty: 'Prof. Suresh', type: 'Theory' }, P3: { subject: 'Maths', faculty: 'Dr. Mathur', type: 'Theory' }, P4: { subject: 'OS', faculty: 'Dr. Priya', type: 'Theory' }, P5: { subject: 'OS', faculty: 'Dr. Priya', type: 'Theory' }, P6: { subject: 'Library', faculty: '-', type: 'Theory' } },
      Tue: { P1: { subject: 'OS', faculty: 'Dr. Priya', type: 'Lab' }, P2: { subject: 'OS', faculty: 'Dr. Priya', type: 'Lab' }, P3: { subject: 'OS', faculty: 'Dr. Priya', type: 'Lab' }, P4: { subject: 'DBMS', faculty: 'Prof. Ramesh', type: 'Theory' }, P5: { subject: 'CN', faculty: 'Prof. Suresh', type: 'Theory' }, P6: { subject: 'Maths', faculty: 'Dr. Mathur', type: 'Theory' } },
      Wed: { P1: { subject: 'Maths', faculty: 'Dr. Mathur', type: 'Theory' }, P2: { subject: 'DBMS', faculty: 'Prof. Ramesh', type: 'Theory' }, P3: { subject: 'CN', faculty: 'Prof. Suresh', type: 'Theory' }, P4: { subject: 'DBMS', faculty: 'Prof. Ramesh', type: 'Lab' }, P5: { subject: 'DBMS', faculty: 'Prof. Ramesh', type: 'Lab' }, P6: { subject: 'DBMS', faculty: 'Prof. Ramesh', type: 'Lab' } },
      Thu: { P1: { subject: 'CN', faculty: 'Prof. Suresh', type: 'Theory' }, P2: { subject: 'OS', faculty: 'Dr. Priya', type: 'Theory' }, P3: { subject: 'Maths', faculty: 'Dr. Mathur', type: 'Theory' }, P4: { subject: 'Sports', faculty: '-', type: 'Theory' }, P5: { subject: 'DBMS', faculty: 'Prof. Ramesh', type: 'Theory' }, P6: { subject: 'CN', faculty: 'Prof. Suresh', type: 'Theory' } },
      Fri: { P1: { subject: 'OS', faculty: 'Dr. Priya', type: 'Theory' }, P2: { subject: 'Maths', faculty: 'Dr. Mathur', type: 'Theory' }, P3: { subject: 'CN', faculty: 'Prof. Suresh', type: 'Theory' }, P4: { subject: 'CN', faculty: 'Prof. Suresh', type: 'Lab' }, P5: { subject: 'CN', faculty: 'Prof. Suresh', type: 'Lab' }, P6: { subject: 'CN', faculty: 'Prof. Suresh', type: 'Lab' } },
    },
    '3B': {
      // Similar structure...
      Mon: { P1: { subject: 'Maths', faculty: 'Dr. Mathur', type: 'Theory' } }
    }
  },
  faculty: {
    'Prof. Ramesh': {
      Mon: { P1: { subject: 'DBMS', class: '3A', type: 'Theory' }, P4: { subject: 'DBMS', class: '3B', type: 'Theory' } },
      Tue: { P4: { subject: 'DBMS', class: '3A', type: 'Theory' } },
      Wed: { P2: { subject: 'DBMS', class: '3A', type: 'Theory' }, P4: { subject: 'DBMS', class: '3A', type: 'Lab' }, P5: { subject: 'DBMS', class: '3A', type: 'Lab' }, P6: { subject: 'DBMS', class: '3A', type: 'Lab' } },
      Thu: { P5: { subject: 'DBMS', class: '3A', type: 'Theory' } },
      Fri: { P2: { subject: 'DBMS', class: '3B', type: 'Theory' } }
    }
  }
};
