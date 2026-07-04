create extension if not exists "pgcrypto";

do $$
begin
  if not exists (select 1 from pg_type where typname = 'app_role') then
    create type public.app_role as enum (
      'administrador',
      'direcao',
      'coordenacao',
      'professor',
      'secretaria',
      'responsavel',
      'estudante'
    );
  end if;
end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role public.app_role not null default 'estudante',
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  photo_url text,
  enrollment_code text not null unique,
  grade text not null,
  class_group text not null,
  shift text not null default 'Manhã',
  birth_date date,
  address text,
  phone_numbers text[] not null default '{}',
  guardian_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.students add column if not exists photo_url text;
alter table public.students add column if not exists shift text not null default 'Manhã';
alter table public.students add column if not exists birth_date date;
alter table public.students add column if not exists address text;
alter table public.students add column if not exists phone_numbers text[] not null default '{}';

create table if not exists public.student_guardians (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  profile_id uuid references public.profiles(id) on delete set null,
  full_name text not null,
  relation text not null,
  phone text not null,
  email text,
  address text,
  authorized_pickup boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.attendance_records (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  class_date date not null,
  status text not null check (status in ('presente', 'ausente', 'justificado')),
  recorded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (student_id, class_date)
);

create table if not exists public.learning_indicators (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  component text not null,
  knowledge_area text,
  grade text,
  class_group text,
  score numeric(5,2) not null check (score >= 0),
  previous_score numeric(5,2),
  cycle text not null,
  recorded_at timestamptz not null default now()
);

alter table public.learning_indicators add column if not exists knowledge_area text;
alter table public.learning_indicators add column if not exists grade text;
alter table public.learning_indicators add column if not exists class_group text;
alter table public.learning_indicators add column if not exists previous_score numeric(5,2);

create table if not exists public.pedagogical_intervention_plans (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  knowledge_area text not null,
  target text not null,
  action text not null,
  owner text not null,
  deadline date,
  status text not null check (status in ('planejado', 'em_andamento', 'monitoramento', 'concluido')),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.automatic_learning_reports (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  frequency text not null,
  status text not null check (status in ('pronto', 'agendado', 'rascunho')),
  last_generated_at timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.student_grades (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  component text not null,
  cycle text not null,
  score numeric(5,2) not null check (score >= 0),
  recovery_score numeric(5,2),
  status text not null check (status in ('adequado', 'atencao', 'critico')),
  recorded_at timestamptz not null default now()
);

create table if not exists public.student_simulations (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  title text not null,
  area text not null,
  score numeric(5,2) not null check (score >= 0),
  percentile numeric(5,2),
  taken_at date not null,
  created_at timestamptz not null default now()
);

create table if not exists public.student_recovery_plans (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  component text not null,
  status text not null check (status in ('planejada', 'em_andamento', 'concluida')),
  plan text not null,
  deadline date,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.student_occurrences (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  occurrence_type text not null,
  severity text not null check (severity in ('baixa', 'media', 'alta')),
  description text not null,
  responsible text,
  occurred_at timestamptz not null default now(),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.student_aee_records (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  professional text not null,
  support text not null,
  notes text,
  recorded_at timestamptz not null default now(),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.student_active_search_records (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  channel text not null,
  status text not null,
  next_action text,
  contacted_at timestamptz not null default now(),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.student_service_records (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  area text not null,
  professional text not null,
  summary text not null,
  serviced_at timestamptz not null default now(),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.student_timeline_events (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  event_kind text not null,
  title text not null,
  description text,
  owner text,
  occurred_at timestamptz not null,
  source_table text,
  source_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_logs (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete cascade,
  profile_id uuid references public.profiles(id) on delete set null,
  channel text not null,
  subject text not null,
  summary text,
  created_at timestamptz not null default now()
);

create table if not exists public.school_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  starts_at timestamptz not null,
  ends_at timestamptz,
  audience public.app_role[] not null default '{}',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists students_guardian_id_idx on public.students (guardian_id);
create index if not exists student_guardians_student_id_idx on public.student_guardians (student_id);
create index if not exists student_guardians_profile_id_idx on public.student_guardians (profile_id);
create index if not exists attendance_records_student_date_idx on public.attendance_records (student_id, class_date);
create index if not exists learning_indicators_student_id_idx on public.learning_indicators (student_id);
create index if not exists learning_indicators_area_idx on public.learning_indicators (knowledge_area);
create index if not exists learning_indicators_grade_class_idx on public.learning_indicators (grade, class_group);
create index if not exists student_grades_student_id_idx on public.student_grades (student_id);
create index if not exists student_simulations_student_id_idx on public.student_simulations (student_id);
create index if not exists student_recovery_plans_student_id_idx on public.student_recovery_plans (student_id);
create index if not exists student_occurrences_student_id_idx on public.student_occurrences (student_id);
create index if not exists student_aee_records_student_id_idx on public.student_aee_records (student_id);
create index if not exists student_active_search_records_student_id_idx on public.student_active_search_records (student_id);
create index if not exists student_service_records_student_id_idx on public.student_service_records (student_id);
create index if not exists student_timeline_events_student_date_idx on public.student_timeline_events (student_id, occurred_at);
create index if not exists pedagogical_intervention_plans_area_idx on public.pedagogical_intervention_plans (knowledge_area);
create index if not exists automatic_learning_reports_status_idx on public.automatic_learning_reports (status);
create index if not exists contact_logs_student_id_idx on public.contact_logs (student_id);
create index if not exists school_events_starts_at_idx on public.school_events (starts_at);

alter table public.profiles enable row level security;
alter table public.students enable row level security;
alter table public.student_guardians enable row level security;
alter table public.attendance_records enable row level security;
alter table public.learning_indicators enable row level security;
alter table public.pedagogical_intervention_plans enable row level security;
alter table public.automatic_learning_reports enable row level security;
alter table public.student_grades enable row level security;
alter table public.student_simulations enable row level security;
alter table public.student_recovery_plans enable row level security;
alter table public.student_occurrences enable row level security;
alter table public.student_aee_records enable row level security;
alter table public.student_active_search_records enable row level security;
alter table public.student_service_records enable row level security;
alter table public.student_timeline_events enable row level security;
alter table public.contact_logs enable row level security;
alter table public.school_events enable row level security;

create or replace function public.current_app_role()
returns public.app_role
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid()
$$;

create or replace function public.can_view_student(target_student_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select
    public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria')
    or exists (
      select 1 from public.students
      where students.id = target_student_id
      and students.guardian_id = auth.uid()
    )
    or exists (
      select 1 from public.student_guardians
      where student_guardians.student_id = target_student_id
      and student_guardians.profile_id = auth.uid()
    )
$$;

create or replace function public.can_manage_student_records()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria')
$$;

drop policy if exists "profiles_select_own_or_staff" on public.profiles;
create policy "profiles_select_own_or_staff"
on public.profiles for select
to authenticated
using (
  id = auth.uid()
  or public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'secretaria')
);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
on public.profiles for update
to authenticated
using (id = auth.uid())
with check (id = auth.uid());

drop policy if exists "students_staff_select" on public.students;
create policy "students_staff_select"
on public.students for select
to authenticated
using (
  public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria')
  or guardian_id = auth.uid()
);

drop policy if exists "students_staff_write" on public.students;
create policy "students_staff_write"
on public.students for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'secretaria'));

drop policy if exists "student_guardians_select" on public.student_guardians;
create policy "student_guardians_select"
on public.student_guardians for select
to authenticated
using (public.can_view_student(student_id));

drop policy if exists "student_guardians_write" on public.student_guardians;
create policy "student_guardians_write"
on public.student_guardians for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'secretaria'));

drop policy if exists "attendance_staff_select" on public.attendance_records;
create policy "attendance_staff_select"
on public.attendance_records for select
to authenticated
using (
  public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria')
  or exists (
    select 1 from public.students
    where students.id = attendance_records.student_id
    and students.guardian_id = auth.uid()
  )
);

drop policy if exists "attendance_staff_write" on public.attendance_records;
create policy "attendance_staff_write"
on public.attendance_records for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "learning_staff_select" on public.learning_indicators;
create policy "learning_staff_select"
on public.learning_indicators for select
to authenticated
using (
  public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor')
  or exists (
    select 1 from public.students
    where students.id = learning_indicators.student_id
    and students.guardian_id = auth.uid()
  )
);

drop policy if exists "learning_staff_write" on public.learning_indicators;
create policy "learning_staff_write"
on public.learning_indicators for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor'));

drop policy if exists "pedagogical_intervention_plans_select" on public.pedagogical_intervention_plans;
create policy "pedagogical_intervention_plans_select"
on public.pedagogical_intervention_plans for select
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor'));

drop policy if exists "pedagogical_intervention_plans_write" on public.pedagogical_intervention_plans;
create policy "pedagogical_intervention_plans_write"
on public.pedagogical_intervention_plans for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao'));

drop policy if exists "automatic_learning_reports_select" on public.automatic_learning_reports;
create policy "automatic_learning_reports_select"
on public.automatic_learning_reports for select
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor'));

drop policy if exists "automatic_learning_reports_write" on public.automatic_learning_reports;
create policy "automatic_learning_reports_write"
on public.automatic_learning_reports for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao'));

drop policy if exists "student_grades_select" on public.student_grades;
create policy "student_grades_select"
on public.student_grades for select
to authenticated
using (public.can_view_student(student_id));

drop policy if exists "student_grades_write" on public.student_grades;
create policy "student_grades_write"
on public.student_grades for all
to authenticated
using (public.can_manage_student_records())
with check (public.can_manage_student_records());

drop policy if exists "student_simulations_select" on public.student_simulations;
create policy "student_simulations_select"
on public.student_simulations for select
to authenticated
using (public.can_view_student(student_id));

drop policy if exists "student_simulations_write" on public.student_simulations;
create policy "student_simulations_write"
on public.student_simulations for all
to authenticated
using (public.can_manage_student_records())
with check (public.can_manage_student_records());

drop policy if exists "student_recovery_plans_select" on public.student_recovery_plans;
create policy "student_recovery_plans_select"
on public.student_recovery_plans for select
to authenticated
using (public.can_view_student(student_id));

drop policy if exists "student_recovery_plans_write" on public.student_recovery_plans;
create policy "student_recovery_plans_write"
on public.student_recovery_plans for all
to authenticated
using (public.can_manage_student_records())
with check (public.can_manage_student_records());

drop policy if exists "student_occurrences_select" on public.student_occurrences;
create policy "student_occurrences_select"
on public.student_occurrences for select
to authenticated
using (public.can_view_student(student_id));

drop policy if exists "student_occurrences_write" on public.student_occurrences;
create policy "student_occurrences_write"
on public.student_occurrences for all
to authenticated
using (public.can_manage_student_records())
with check (public.can_manage_student_records());

drop policy if exists "student_aee_records_select" on public.student_aee_records;
create policy "student_aee_records_select"
on public.student_aee_records for select
to authenticated
using (public.can_view_student(student_id));

drop policy if exists "student_aee_records_write" on public.student_aee_records;
create policy "student_aee_records_write"
on public.student_aee_records for all
to authenticated
using (public.can_manage_student_records())
with check (public.can_manage_student_records());

drop policy if exists "student_active_search_records_select" on public.student_active_search_records;
create policy "student_active_search_records_select"
on public.student_active_search_records for select
to authenticated
using (public.can_view_student(student_id));

drop policy if exists "student_active_search_records_write" on public.student_active_search_records;
create policy "student_active_search_records_write"
on public.student_active_search_records for all
to authenticated
using (public.can_manage_student_records())
with check (public.can_manage_student_records());

drop policy if exists "student_service_records_select" on public.student_service_records;
create policy "student_service_records_select"
on public.student_service_records for select
to authenticated
using (public.can_view_student(student_id));

drop policy if exists "student_service_records_write" on public.student_service_records;
create policy "student_service_records_write"
on public.student_service_records for all
to authenticated
using (public.can_manage_student_records())
with check (public.can_manage_student_records());

drop policy if exists "student_timeline_events_select" on public.student_timeline_events;
create policy "student_timeline_events_select"
on public.student_timeline_events for select
to authenticated
using (public.can_view_student(student_id));

drop policy if exists "student_timeline_events_write" on public.student_timeline_events;
create policy "student_timeline_events_write"
on public.student_timeline_events for all
to authenticated
using (public.can_manage_student_records())
with check (public.can_manage_student_records());

drop policy if exists "contact_staff_select" on public.contact_logs;
create policy "contact_staff_select"
on public.contact_logs for select
to authenticated
using (
  public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria')
  or profile_id = auth.uid()
);

drop policy if exists "contact_staff_write" on public.contact_logs;
create policy "contact_staff_write"
on public.contact_logs for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "events_authenticated_select" on public.school_events;
create policy "events_authenticated_select"
on public.school_events for select
to authenticated
using (
  cardinality(audience) = 0
  or public.current_app_role() = any(audience)
  or public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'secretaria')
);

drop policy if exists "events_staff_write" on public.school_events;
create policy "events_staff_write"
on public.school_events for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'secretaria'));

create table if not exists public.bi_indicator_snapshots (
  id uuid primary key default gen_random_uuid(),
  school_year text not null,
  grade text,
  class_group text,
  shift text,
  knowledge_area text,
  approval_rate numeric(5,2),
  failure_rate numeric(5,2),
  dropout_rate numeric(5,2),
  attendance_rate numeric(5,2),
  learning_average numeric(5,2),
  active_search_count integer not null default 0,
  aee_count integer not null default 0,
  simulation_average numeric(5,2),
  enem_score numeric(6,2),
  recovery_count integer not null default 0,
  captured_at timestamptz not null default now()
);

create table if not exists public.family_notifications (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete cascade,
  guardian_id uuid references public.profiles(id) on delete set null,
  title text not null,
  message text not null,
  channel text not null,
  priority text not null default 'normal',
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.absence_justifications (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  guardian_id uuid references public.profiles(id) on delete set null,
  absence_date date not null,
  reason text not null,
  attachment_url text,
  status text not null default 'enviada',
  created_at timestamptz not null default now()
);

create table if not exists public.document_requests (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete cascade,
  requester_id uuid references public.profiles(id) on delete set null,
  document_type text not null,
  status text not null default 'solicitado',
  due_date date,
  created_at timestamptz not null default now()
);

create table if not exists public.appointment_requests (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete cascade,
  requester_id uuid references public.profiles(id) on delete set null,
  area text not null,
  requested_at timestamptz not null,
  status text not null default 'solicitado',
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.teacher_class_assignments (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid references public.profiles(id) on delete cascade,
  component text not null,
  grade text not null,
  class_group text not null,
  school_year text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.teacher_lesson_plans (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid references public.profiles(id) on delete set null,
  class_group text not null,
  component text not null,
  title text not null,
  description text,
  status text not null default 'rascunho',
  planned_for date,
  created_at timestamptz not null default now()
);

create table if not exists public.teacher_assessments (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid references public.profiles(id) on delete set null,
  class_group text not null,
  component text not null,
  title text not null,
  status text not null default 'programada',
  scheduled_for date,
  created_at timestamptz not null default now()
);

create table if not exists public.school_memory_records (
  id uuid primary key default gen_random_uuid(),
  year text not null,
  category text not null,
  title text not null,
  description text,
  asset_type text not null,
  asset_url text,
  author text,
  event_date date,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists bi_indicator_snapshots_filters_idx on public.bi_indicator_snapshots (school_year, grade, class_group, shift, knowledge_area);
create index if not exists family_notifications_student_idx on public.family_notifications (student_id, guardian_id);
create index if not exists absence_justifications_student_idx on public.absence_justifications (student_id, absence_date);
create index if not exists document_requests_student_idx on public.document_requests (student_id, status);
create index if not exists appointment_requests_student_idx on public.appointment_requests (student_id, requested_at);
create index if not exists teacher_class_assignments_teacher_idx on public.teacher_class_assignments (teacher_id, school_year);
create index if not exists teacher_lesson_plans_teacher_idx on public.teacher_lesson_plans (teacher_id, class_group);
create index if not exists teacher_assessments_teacher_idx on public.teacher_assessments (teacher_id, class_group);
create index if not exists school_memory_records_year_category_idx on public.school_memory_records (year, category);

alter table public.bi_indicator_snapshots enable row level security;
alter table public.family_notifications enable row level security;
alter table public.absence_justifications enable row level security;
alter table public.document_requests enable row level security;
alter table public.appointment_requests enable row level security;
alter table public.teacher_class_assignments enable row level security;
alter table public.teacher_lesson_plans enable row level security;
alter table public.teacher_assessments enable row level security;
alter table public.school_memory_records enable row level security;

drop policy if exists "bi_indicator_snapshots_select" on public.bi_indicator_snapshots;
create policy "bi_indicator_snapshots_select"
on public.bi_indicator_snapshots for select
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao'));

drop policy if exists "bi_indicator_snapshots_write" on public.bi_indicator_snapshots;
create policy "bi_indicator_snapshots_write"
on public.bi_indicator_snapshots for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao'));

drop policy if exists "family_notifications_select" on public.family_notifications;
create policy "family_notifications_select"
on public.family_notifications for select
to authenticated
using (
  public.can_view_student(student_id)
  or guardian_id = auth.uid()
);

drop policy if exists "family_notifications_write" on public.family_notifications;
create policy "family_notifications_write"
on public.family_notifications for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "absence_justifications_select" on public.absence_justifications;
create policy "absence_justifications_select"
on public.absence_justifications for select
to authenticated
using (public.can_view_student(student_id));

drop policy if exists "absence_justifications_insert" on public.absence_justifications;
create policy "absence_justifications_insert"
on public.absence_justifications for insert
to authenticated
with check (public.can_view_student(student_id));

drop policy if exists "document_requests_access" on public.document_requests;
create policy "document_requests_access"
on public.document_requests for all
to authenticated
using (student_id is null or public.can_view_student(student_id) or public.current_app_role() in ('administrador', 'direcao', 'secretaria'))
with check (student_id is null or public.can_view_student(student_id) or public.current_app_role() in ('administrador', 'direcao', 'secretaria'));

drop policy if exists "appointment_requests_access" on public.appointment_requests;
create policy "appointment_requests_access"
on public.appointment_requests for all
to authenticated
using (student_id is null or public.can_view_student(student_id) or public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'secretaria'))
with check (student_id is null or public.can_view_student(student_id) or public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'secretaria'));

drop policy if exists "teacher_class_assignments_select" on public.teacher_class_assignments;
create policy "teacher_class_assignments_select"
on public.teacher_class_assignments for select
to authenticated
using (teacher_id = auth.uid() or public.current_app_role() in ('administrador', 'direcao', 'coordenacao'));

drop policy if exists "teacher_class_assignments_write" on public.teacher_class_assignments;
create policy "teacher_class_assignments_write"
on public.teacher_class_assignments for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao'));

drop policy if exists "teacher_lesson_plans_access" on public.teacher_lesson_plans;
create policy "teacher_lesson_plans_access"
on public.teacher_lesson_plans for all
to authenticated
using (teacher_id = auth.uid() or public.current_app_role() in ('administrador', 'direcao', 'coordenacao'))
with check (teacher_id = auth.uid() or public.current_app_role() in ('administrador', 'direcao', 'coordenacao'));

drop policy if exists "teacher_assessments_access" on public.teacher_assessments;
create policy "teacher_assessments_access"
on public.teacher_assessments for all
to authenticated
using (teacher_id = auth.uid() or public.current_app_role() in ('administrador', 'direcao', 'coordenacao'))
with check (teacher_id = auth.uid() or public.current_app_role() in ('administrador', 'direcao', 'coordenacao'));

drop policy if exists "school_memory_records_select" on public.school_memory_records;
create policy "school_memory_records_select"
on public.school_memory_records for select
to authenticated
using (true);

drop policy if exists "school_memory_records_write" on public.school_memory_records;
create policy "school_memory_records_write"
on public.school_memory_records for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

create table if not exists public.silva_ai_conversations (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete set null,
  prompt text not null,
  answer text not null,
  provider text not null default 'demo',
  created_at timestamptz not null default now()
);

create table if not exists public.infrastructure_assets (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  patrimony_number text not null unique,
  location text not null,
  conservation_state text not null,
  last_maintenance date,
  next_maintenance date,
  responsible text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.infrastructure_maintenance_alerts (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid references public.infrastructure_assets(id) on delete cascade,
  title text not null,
  description text,
  status text not null default 'aberto',
  due_date date,
  created_at timestamptz not null default now()
);

create table if not exists public.highlight_posts (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  title text not null,
  description text,
  person text,
  photo_url text,
  certificate_url text,
  published_at timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.active_search_cases (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete cascade,
  student_name text not null,
  class_group text not null,
  reason text not null,
  contact_history text[] not null default '{}',
  referrals text[] not null default '{}',
  status text not null check (status in ('aberto', 'em_acompanhamento', 'resolvido')),
  last_contact_at timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists silva_ai_conversations_profile_idx on public.silva_ai_conversations (profile_id, created_at);
create index if not exists infrastructure_assets_category_idx on public.infrastructure_assets (category, conservation_state);
create index if not exists infrastructure_maintenance_alerts_asset_idx on public.infrastructure_maintenance_alerts (asset_id, status);
create index if not exists highlight_posts_category_idx on public.highlight_posts (category, published_at);
create index if not exists active_search_cases_status_idx on public.active_search_cases (status, class_group);

alter table public.silva_ai_conversations enable row level security;
alter table public.infrastructure_assets enable row level security;
alter table public.infrastructure_maintenance_alerts enable row level security;
alter table public.highlight_posts enable row level security;
alter table public.active_search_cases enable row level security;

drop policy if exists "silva_ai_conversations_access" on public.silva_ai_conversations;
create policy "silva_ai_conversations_access"
on public.silva_ai_conversations for all
to authenticated
using (profile_id = auth.uid() or public.current_app_role() in ('administrador', 'direcao', 'coordenacao'))
with check (profile_id = auth.uid() or public.current_app_role() in ('administrador', 'direcao', 'coordenacao'));

drop policy if exists "infrastructure_assets_access" on public.infrastructure_assets;
create policy "infrastructure_assets_access"
on public.infrastructure_assets for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'secretaria'));

drop policy if exists "infrastructure_maintenance_alerts_access" on public.infrastructure_maintenance_alerts;
create policy "infrastructure_maintenance_alerts_access"
on public.infrastructure_maintenance_alerts for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'secretaria'));

drop policy if exists "highlight_posts_select" on public.highlight_posts;
create policy "highlight_posts_select"
on public.highlight_posts for select
to authenticated
using (true);

drop policy if exists "highlight_posts_write" on public.highlight_posts;
create policy "highlight_posts_write"
on public.highlight_posts for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "active_search_cases_access" on public.active_search_cases;
create policy "active_search_cases_access"
on public.active_search_cases for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

create table if not exists public.inclusive_aee_plans (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete cascade,
  report text not null,
  specific_needs text[] not null default '{}',
  individual_plan text not null,
  status text not null default 'planejado',
  next_review date,
  responsible_professional text not null,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inclusive_aee_services (
  id uuid primary key default gen_random_uuid(),
  aee_plan_id uuid references public.inclusive_aee_plans(id) on delete cascade,
  student_id uuid references public.students(id) on delete cascade,
  service_date date not null,
  service_type text not null,
  professional text not null,
  summary text not null,
  evolution_progress numeric(5,2),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.intelligent_reports (
  id uuid primary key default gen_random_uuid(),
  template text not null,
  title text not null,
  filters jsonb not null default '{}'::jsonb,
  sections jsonb not null default '[]'::jsonb,
  status text not null default 'rascunho',
  exported_at timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.institutional_documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  document_type text not null,
  school_year text,
  department text not null,
  status text not null default 'publicado',
  summary text,
  tags text[] not null default '{}',
  file_url text,
  created_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.director_alerts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  severity text not null default 'info',
  source_module text,
  status text not null default 'aberto',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.pedagogical_intervention_cycles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  scope text not null,
  target text not null,
  knowledge_area text not null,
  current_stage text not null,
  diagnostic text not null,
  action_plan text not null,
  intervention text,
  reassessment text,
  result text,
  progress numeric(5,2) not null default 0,
  responsible text not null,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.school_goals (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  area text not null,
  current_value numeric(8,2) not null default 0,
  target_value numeric(8,2) not null,
  unit text not null,
  deadline date,
  status text not null default 'no_prazo',
  owner text not null,
  actions text[] not null default '{}',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.digital_tv_slides (
  id uuid primary key default gen_random_uuid(),
  slide_type text not null,
  title text not null,
  subtitle text,
  highlight text,
  media_url text,
  display_order integer not null default 0,
  active boolean not null default true,
  publish_from timestamptz,
  publish_until timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists inclusive_aee_plans_student_idx on public.inclusive_aee_plans (student_id, status);
create index if not exists inclusive_aee_services_plan_idx on public.inclusive_aee_services (aee_plan_id, service_date);
create index if not exists intelligent_reports_template_idx on public.intelligent_reports (template, created_at);
create index if not exists institutional_documents_search_idx on public.institutional_documents (document_type, school_year, status);
create index if not exists director_alerts_status_idx on public.director_alerts (status, severity, created_at);
create index if not exists pedagogical_intervention_cycles_stage_idx on public.pedagogical_intervention_cycles (current_stage, knowledge_area);
create index if not exists school_goals_status_idx on public.school_goals (status, area);
create index if not exists digital_tv_slides_active_idx on public.digital_tv_slides (active, display_order);

alter table public.inclusive_aee_plans enable row level security;
alter table public.inclusive_aee_services enable row level security;
alter table public.intelligent_reports enable row level security;
alter table public.institutional_documents enable row level security;
alter table public.director_alerts enable row level security;
alter table public.pedagogical_intervention_cycles enable row level security;
alter table public.school_goals enable row level security;
alter table public.digital_tv_slides enable row level security;

drop policy if exists "inclusive_aee_plans_access" on public.inclusive_aee_plans;
create policy "inclusive_aee_plans_access"
on public.inclusive_aee_plans for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "inclusive_aee_services_access" on public.inclusive_aee_services;
create policy "inclusive_aee_services_access"
on public.inclusive_aee_services for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "intelligent_reports_access" on public.intelligent_reports;
create policy "intelligent_reports_access"
on public.intelligent_reports for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "institutional_documents_select" on public.institutional_documents;
create policy "institutional_documents_select"
on public.institutional_documents for select
to authenticated
using (true);

drop policy if exists "institutional_documents_write" on public.institutional_documents;
create policy "institutional_documents_write"
on public.institutional_documents for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'secretaria'));

drop policy if exists "director_alerts_access" on public.director_alerts;
create policy "director_alerts_access"
on public.director_alerts for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao'))
with check (public.current_app_role() in ('administrador', 'direcao'));

drop policy if exists "pedagogical_intervention_cycles_access" on public.pedagogical_intervention_cycles;
create policy "pedagogical_intervention_cycles_access"
on public.pedagogical_intervention_cycles for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor'));

drop policy if exists "school_goals_access" on public.school_goals;
create policy "school_goals_access"
on public.school_goals for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao'));

drop policy if exists "digital_tv_slides_select" on public.digital_tv_slides;
create policy "digital_tv_slides_select"
on public.digital_tv_slides for select
to authenticated
using (active = true or public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'secretaria'));

drop policy if exists "digital_tv_slides_write" on public.digital_tv_slides;
create policy "digital_tv_slides_write"
on public.digital_tv_slides for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'secretaria'));

create table if not exists public.learning_observatory_snapshots (
  id uuid primary key default gen_random_uuid(),
  school_year text not null,
  period text not null,
  grade text,
  class_group text,
  knowledge_area text,
  student_id uuid references public.students(id) on delete cascade,
  current_score numeric(5,2) not null,
  previous_score numeric(5,2),
  growth numeric(5,2),
  regression_flag boolean not null default false,
  recorded_at timestamptz not null default now(),
  created_by uuid references public.profiles(id) on delete set null
);

create table if not exists public.external_assessment_indicators (
  id uuid primary key default gen_random_uuid(),
  school_year text not null,
  assessment_type text not null,
  participation numeric(5,2) not null,
  performance numeric(8,2) not null,
  evolution numeric(8,2),
  target numeric(8,2),
  status text not null default 'no_ritmo',
  recorded_at timestamptz not null default now(),
  created_by uuid references public.profiles(id) on delete set null
);

create table if not exists public.external_assessment_reports (
  id uuid primary key default gen_random_uuid(),
  assessment_type text not null,
  title text not null,
  summary text not null,
  status text not null default 'gerado',
  generated_at timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.school_projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  objective text not null,
  responsible text not null,
  team text[] not null default '{}',
  schedule jsonb not null default '[]'::jsonb,
  results text,
  status text not null default 'planejamento',
  progress numeric(5,2) not null default 0,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.school_project_evidences (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.school_projects(id) on delete cascade,
  evidence_type text not null,
  title text not null,
  evidence_url text,
  recorded_at date not null default current_date,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.meeting_records (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  meeting_type text not null,
  scheduled_at timestamptz not null,
  location text not null,
  participants text[] not null default '{}',
  attendance_list jsonb not null default '[]'::jsonb,
  automatic_minutes text,
  action_plan text[] not null default '{}',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.meeting_referrals (
  id uuid primary key default gen_random_uuid(),
  meeting_id uuid references public.meeting_records(id) on delete cascade,
  description text not null,
  owner text not null,
  deadline date,
  status text not null default 'aberto',
  created_at timestamptz not null default now()
);

create table if not exists public.continuing_education_courses (
  id uuid primary key default gen_random_uuid(),
  course text not null,
  workload integer not null,
  certificate_status text not null default 'nao_emitido',
  course_date date not null,
  area text not null,
  status text not null default 'programado',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.continuing_education_participants (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references public.continuing_education_courses(id) on delete cascade,
  profile_id uuid references public.profiles(id) on delete set null,
  participant_name text not null,
  role text,
  certificate_url text,
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists learning_observatory_snapshots_lookup_idx on public.learning_observatory_snapshots (school_year, period, class_group, knowledge_area);
create index if not exists external_assessment_indicators_lookup_idx on public.external_assessment_indicators (school_year, assessment_type);
create index if not exists external_assessment_reports_type_idx on public.external_assessment_reports (assessment_type, status);
create index if not exists school_projects_status_idx on public.school_projects (status, progress);
create index if not exists school_project_evidences_project_idx on public.school_project_evidences (project_id, recorded_at);
create index if not exists meeting_records_type_idx on public.meeting_records (meeting_type, scheduled_at);
create index if not exists meeting_referrals_meeting_idx on public.meeting_referrals (meeting_id, status);
create index if not exists continuing_education_courses_status_idx on public.continuing_education_courses (status, area);
create index if not exists continuing_education_participants_profile_idx on public.continuing_education_participants (profile_id, course_id);

alter table public.learning_observatory_snapshots enable row level security;
alter table public.external_assessment_indicators enable row level security;
alter table public.external_assessment_reports enable row level security;
alter table public.school_projects enable row level security;
alter table public.school_project_evidences enable row level security;
alter table public.meeting_records enable row level security;
alter table public.meeting_referrals enable row level security;
alter table public.continuing_education_courses enable row level security;
alter table public.continuing_education_participants enable row level security;

drop policy if exists "learning_observatory_snapshots_access" on public.learning_observatory_snapshots;
create policy "learning_observatory_snapshots_access"
on public.learning_observatory_snapshots for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor'));

drop policy if exists "external_assessment_indicators_access" on public.external_assessment_indicators;
create policy "external_assessment_indicators_access"
on public.external_assessment_indicators for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor'));

drop policy if exists "external_assessment_reports_access" on public.external_assessment_reports;
create policy "external_assessment_reports_access"
on public.external_assessment_reports for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor'));

drop policy if exists "school_projects_access" on public.school_projects;
create policy "school_projects_access"
on public.school_projects for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "school_project_evidences_access" on public.school_project_evidences;
create policy "school_project_evidences_access"
on public.school_project_evidences for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "meeting_records_access" on public.meeting_records;
create policy "meeting_records_access"
on public.meeting_records for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "meeting_referrals_access" on public.meeting_referrals;
create policy "meeting_referrals_access"
on public.meeting_referrals for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "continuing_education_courses_access" on public.continuing_education_courses;
create policy "continuing_education_courses_access"
on public.continuing_education_courses for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "continuing_education_participants_access" on public.continuing_education_participants;
create policy "continuing_education_participants_access"
on public.continuing_education_participants for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria') or profile_id = auth.uid())
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria') or profile_id = auth.uid());

create table if not exists public.staff_functional_records (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete set null,
  full_name text not null,
  role text not null,
  discipline text,
  workload integer not null default 0,
  schedule text,
  education text,
  absences integer not null default 0,
  leaves text[] not null default '{}',
  status text not null default 'regular',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.occurrence_center_records (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete set null,
  title text not null,
  category text not null,
  class_group text,
  severity text not null default 'media',
  description text not null,
  referral text,
  follow_up text,
  status text not null default 'registrada',
  occurred_at timestamptz not null default now(),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.protection_network_cases (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete set null,
  student_name text not null,
  class_group text,
  reason text not null,
  agencies text[] not null default '{}',
  priority text not null default 'monitorar',
  status text not null default 'aberto',
  next_action text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.protection_network_referrals (
  id uuid primary key default gen_random_uuid(),
  case_id uuid references public.protection_network_cases(id) on delete cascade,
  agency text not null,
  summary text not null,
  document_number text,
  referred_at date not null default current_date,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.satisfaction_surveys (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  audience text not null,
  questions jsonb not null default '[]'::jsonb,
  status text not null default 'rascunho',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.satisfaction_survey_results (
  id uuid primary key default gen_random_uuid(),
  survey_id uuid references public.satisfaction_surveys(id) on delete cascade,
  audience text not null,
  average numeric(4,2) not null,
  responses integer not null default 0,
  recorded_at timestamptz not null default now()
);

create table if not exists public.official_documents (
  id uuid primary key default gen_random_uuid(),
  document_type text not null,
  document_number text not null unique,
  subject text not null,
  recipient text not null,
  summary text,
  status text not null default 'rascunho',
  issued_at date,
  file_url text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.association_finance_entries (
  id uuid primary key default gen_random_uuid(),
  entry_kind text not null,
  description text not null,
  category text not null,
  amount numeric(12,2) not null,
  entry_date date not null,
  document_url text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.transparency_public_items (
  id uuid primary key default gen_random_uuid(),
  section text not null,
  title text not null,
  description text not null,
  published_at date not null default current_date,
  public_url text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.certificate_records (
  id uuid primary key default gen_random_uuid(),
  certificate_type text not null,
  recipient_name text not null,
  title text not null,
  workload integer,
  qr_code text not null unique,
  status text not null default 'pendente',
  issued_at date,
  pdf_url text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.pwa_notification_subscriptions (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  endpoint text not null,
  keys jsonb not null default '{}'::jsonb,
  enabled boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.educational_intelligence_alerts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete set null,
  student_name text not null,
  class_group text,
  risk_type text not null,
  severity text not null,
  evidence text not null,
  recommendation text not null,
  source_modules text[] not null default '{}',
  status text not null default 'aberto',
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

create index if not exists staff_functional_records_status_idx on public.staff_functional_records (status, role);
create index if not exists occurrence_center_records_category_idx on public.occurrence_center_records (category, status, occurred_at);
create index if not exists protection_network_cases_status_idx on public.protection_network_cases (status, priority);
create index if not exists protection_network_referrals_case_idx on public.protection_network_referrals (case_id, agency);
create index if not exists satisfaction_surveys_audience_idx on public.satisfaction_surveys (audience, status);
create index if not exists official_documents_number_idx on public.official_documents (document_type, document_number);
create index if not exists association_finance_entries_date_idx on public.association_finance_entries (entry_kind, entry_date);
create index if not exists transparency_public_items_section_idx on public.transparency_public_items (section, active);
create index if not exists certificate_records_type_idx on public.certificate_records (certificate_type, status);
create index if not exists pwa_notification_subscriptions_profile_idx on public.pwa_notification_subscriptions (profile_id, enabled);
create index if not exists educational_intelligence_alerts_status_idx on public.educational_intelligence_alerts (risk_type, severity, status);

alter table public.staff_functional_records enable row level security;
alter table public.occurrence_center_records enable row level security;
alter table public.protection_network_cases enable row level security;
alter table public.protection_network_referrals enable row level security;
alter table public.satisfaction_surveys enable row level security;
alter table public.satisfaction_survey_results enable row level security;
alter table public.official_documents enable row level security;
alter table public.association_finance_entries enable row level security;
alter table public.transparency_public_items enable row level security;
alter table public.certificate_records enable row level security;
alter table public.pwa_notification_subscriptions enable row level security;
alter table public.educational_intelligence_alerts enable row level security;

drop policy if exists "staff_functional_records_access" on public.staff_functional_records;
create policy "staff_functional_records_access"
on public.staff_functional_records for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'secretaria'));

drop policy if exists "occurrence_center_records_access" on public.occurrence_center_records;
create policy "occurrence_center_records_access"
on public.occurrence_center_records for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "protection_network_cases_access" on public.protection_network_cases;
create policy "protection_network_cases_access"
on public.protection_network_cases for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'secretaria'));

drop policy if exists "protection_network_referrals_access" on public.protection_network_referrals;
create policy "protection_network_referrals_access"
on public.protection_network_referrals for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'secretaria'));

drop policy if exists "satisfaction_surveys_access" on public.satisfaction_surveys;
create policy "satisfaction_surveys_access"
on public.satisfaction_surveys for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "satisfaction_survey_results_access" on public.satisfaction_survey_results;
create policy "satisfaction_survey_results_access"
on public.satisfaction_survey_results for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "official_documents_access" on public.official_documents;
create policy "official_documents_access"
on public.official_documents for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'secretaria'));

drop policy if exists "association_finance_entries_access" on public.association_finance_entries;
create policy "association_finance_entries_access"
on public.association_finance_entries for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'secretaria'));

drop policy if exists "transparency_public_items_select" on public.transparency_public_items;
create policy "transparency_public_items_select"
on public.transparency_public_items for select
to anon, authenticated
using (active = true);

drop policy if exists "transparency_public_items_write" on public.transparency_public_items;
create policy "transparency_public_items_write"
on public.transparency_public_items for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'secretaria'));

drop policy if exists "certificate_records_access" on public.certificate_records;
create policy "certificate_records_access"
on public.certificate_records for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao', 'professor', 'secretaria'));

drop policy if exists "pwa_notification_subscriptions_access" on public.pwa_notification_subscriptions;
create policy "pwa_notification_subscriptions_access"
on public.pwa_notification_subscriptions for all
to authenticated
using (profile_id = auth.uid() or public.current_app_role() in ('administrador', 'direcao'))
with check (profile_id = auth.uid() or public.current_app_role() in ('administrador', 'direcao'));

drop policy if exists "educational_intelligence_alerts_access" on public.educational_intelligence_alerts;
create policy "educational_intelligence_alerts_access"
on public.educational_intelligence_alerts for all
to authenticated
using (public.current_app_role() in ('administrador', 'direcao', 'coordenacao'))
with check (public.current_app_role() in ('administrador', 'direcao', 'coordenacao'));
