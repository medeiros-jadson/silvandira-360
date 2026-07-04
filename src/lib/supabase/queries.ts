import { getSupabaseClient } from "@/lib/supabase/client";
import type { DashboardFilters } from "@/types/dashboard";
import type { LearningFilters } from "@/types/learning";

export async function fetchStudentCount() {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return null;
  }

  const { count, error } = await supabase.from("students").select("id", { count: "exact", head: true });

  if (error) {
    throw error;
  }

  return count ?? 0;
}

export async function fetchLearningIndicators(studentId: string) {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from("learning_indicators")
    .select("*")
    .eq("student_id", studentId)
    .order("recorded_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data ?? [];
}

export async function fetchExecutiveDashboardCounts(filters: DashboardFilters) {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return null;
  }

  const [students, attendance, learning, events, contacts] = await Promise.all([
    supabase.from("students").select("id", { count: "exact", head: true }),
    supabase.from("attendance_records").select("id", { count: "exact", head: true }),
    supabase.from("learning_indicators").select("id", { count: "exact", head: true }),
    supabase.from("school_events").select("id", { count: "exact", head: true }),
    supabase.from("contact_logs").select("id", { count: "exact", head: true })
  ]);

  const error = students.error ?? attendance.error ?? learning.error ?? events.error ?? contacts.error;

  if (error) {
    throw error;
  }

  return {
    filters,
    students: students.count ?? 0,
    attendanceRecords: attendance.count ?? 0,
    learningIndicators: learning.count ?? 0,
    events: events.count ?? 0,
    contacts: contacts.count ?? 0
  };
}

export async function fetchStudent360ProfileData(studentId: string) {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return null;
  }

  const [
    student,
    guardians,
    attendance,
    grades,
    simulations,
    recoveryPlans,
    occurrences,
    aeeRecords,
    activeSearch,
    services,
    timeline
  ] = await Promise.all([
    supabase.from("students").select("*").eq("id", studentId).single(),
    supabase.from("student_guardians").select("*").eq("student_id", studentId).order("created_at"),
    supabase.from("attendance_records").select("*").eq("student_id", studentId).order("class_date", { ascending: false }),
    supabase.from("student_grades").select("*").eq("student_id", studentId).order("recorded_at", { ascending: false }),
    supabase.from("student_simulations").select("*").eq("student_id", studentId).order("taken_at", { ascending: false }),
    supabase.from("student_recovery_plans").select("*").eq("student_id", studentId).order("created_at", { ascending: false }),
    supabase.from("student_occurrences").select("*").eq("student_id", studentId).order("occurred_at", { ascending: false }),
    supabase.from("student_aee_records").select("*").eq("student_id", studentId).order("recorded_at", { ascending: false }),
    supabase
      .from("student_active_search_records")
      .select("*")
      .eq("student_id", studentId)
      .order("contacted_at", { ascending: false }),
    supabase.from("student_service_records").select("*").eq("student_id", studentId).order("serviced_at", { ascending: false }),
    supabase.from("student_timeline_events").select("*").eq("student_id", studentId).order("occurred_at", { ascending: false })
  ]);

  const error =
    student.error ??
    guardians.error ??
    attendance.error ??
    grades.error ??
    simulations.error ??
    recoveryPlans.error ??
    occurrences.error ??
    aeeRecords.error ??
    activeSearch.error ??
    services.error ??
    timeline.error;

  if (error) {
    throw error;
  }

  return {
    student: student.data,
    guardians: guardians.data ?? [],
    attendance: attendance.data ?? [],
    grades: grades.data ?? [],
    simulations: simulations.data ?? [],
    recoveryPlans: recoveryPlans.data ?? [],
    occurrences: occurrences.data ?? [],
    aeeRecords: aeeRecords.data ?? [],
    activeSearch: activeSearch.data ?? [],
    services: services.data ?? [],
    timeline: timeline.data ?? []
  };
}

export async function fetchLearning360Data(filters: LearningFilters) {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return null;
  }

  let learningQuery = supabase.from("learning_indicators").select("*").eq("cycle", filters.anoLetivo);

  if (filters.serie !== "todos") {
    learningQuery = learningQuery.eq("grade", filters.serie);
  }

  if (filters.turma !== "todos") {
    learningQuery = learningQuery.eq("class_group", filters.turma);
  }

  if (filters.area !== "todos") {
    learningQuery = learningQuery.eq("knowledge_area", filters.area);
  }

  const [learning, interventionPlans, reports] = await Promise.all([
    learningQuery.order("recorded_at", { ascending: false }),
    supabase.from("pedagogical_intervention_plans").select("*").order("deadline", { ascending: true }),
    supabase.from("automatic_learning_reports").select("*").order("created_at", { ascending: false })
  ]);

  const error = learning.error ?? interventionPlans.error ?? reports.error;

  if (error) {
    throw error;
  }

  return {
    filters,
    learningIndicators: learning.data ?? [],
    interventionPlans: interventionPlans.data ?? [],
    automaticReports: reports.data ?? []
  };
}
