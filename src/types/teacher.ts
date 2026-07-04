export type TeacherClassPerformance = {
  classGroup: string;
  grade: string;
  students: number;
  attendance: number;
  average: number;
  interventions: number;
};

export type TeacherTaskRecord = {
  id: string;
  title: string;
  description: string;
  classGroup: string;
  status: string;
  dueDate: string;
};

export type TeacherPortalData = {
  teacherName: string;
  component: string;
  classes: TeacherClassPerformance[];
  lessonPlans: TeacherTaskRecord[];
  assessments: TeacherTaskRecord[];
  occurrences: TeacherTaskRecord[];
  interventions: TeacherTaskRecord[];
  reports: TeacherTaskRecord[];
};
