"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getStudentProfile, getStudentTimeline } from "@/data/student-profile";
import { cn } from "@/lib/utils";
import type { Student360Profile, StudentProfileTabId, StudentTimelineEvent } from "@/types/student-profile";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;

const tabs: { id: StudentProfileTabId; label: string; icon: string }[] = [
  { id: "dados", label: "Dados Gerais", icon: "IdCard" },
  { id: "responsaveis", label: "Responsáveis", icon: "UsersRound" },
  { id: "frequencia", label: "Frequência", icon: "CalendarCheck" },
  { id: "notas", label: "Notas", icon: "ClipboardList" },
  { id: "simulados", label: "Simulados", icon: "FileCheck2" },
  { id: "recuperacao", label: "Recuperação", icon: "RefreshCw" },
  { id: "ocorrencias", label: "Ocorrências", icon: "TriangleAlert" },
  { id: "aee", label: "AEE", icon: "HeartHandshake" },
  { id: "busca-ativa", label: "Busca Ativa", icon: "Radar" },
  { id: "atendimentos", label: "Atendimentos", icon: "MessagesSquare" },
  { id: "linha-tempo", label: "Linha do Tempo", icon: "History" }
];

const timelineTone: Record<StudentTimelineEvent["kind"], string> = {
  dados: "bg-zinc-700",
  responsavel: "bg-sky-500",
  frequencia: "bg-primary",
  nota: "bg-indigo-500",
  simulado: "bg-cyan-500",
  recuperacao: "bg-amber-400",
  ocorrencia: "bg-rose-500",
  aee: "bg-emerald-500",
  "busca-ativa": "bg-orange-500",
  atendimento: "bg-violet-500"
};

type Student360ProfileProps = {
  studentId: string;
};

type InfoItemProps = {
  label: string;
  value: string;
  icon?: string;
};

type SectionProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(
    new Date(date)
  );
}

function InfoItem({ label, value, icon = "Circle" }: InfoItemProps) {
  const Icon = iconLibrary[icon] ?? iconLibrary.Circle;

  return (
    <div className="rounded-lg border bg-white p-4">
      <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-normal text-muted-foreground">
        <Icon className="size-4 text-primary" />
        {label}
      </div>
      <p className="text-sm font-semibold leading-6 text-zinc-950">{value}</p>
    </div>
  );
}

function Section({ title, description, children }: SectionProps) {
  return (
    <Card className="bg-white">
      <CardHeader className="pb-3">
        <CardTitle>{title}</CardTitle>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function RecordRow({
  title,
  description,
  meta,
  badge,
  tone = "secondary"
}: {
  title: string;
  description: string;
  meta: string;
  badge?: string;
  tone?: "secondary" | "outline" | "destructive";
}) {
  return (
    <div className="rounded-lg border bg-zinc-50 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-zinc-950">{title}</p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
        {badge ? (
          <Badge variant={tone} className="w-fit shrink-0">
            {badge}
          </Badge>
        ) : null}
      </div>
      <p className="mt-3 text-xs font-medium text-muted-foreground">{meta}</p>
    </div>
  );
}

function StudentHeader({ profile }: { profile: Student360Profile }) {
  return (
    <section className="rounded-lg border bg-white p-5 shadow-soft">
      <div className="grid gap-5 lg:grid-cols-[180px_1fr]">
        <div className="mx-auto w-full max-w-[180px] lg:mx-0">
          <div className="relative aspect-square overflow-hidden rounded-lg border bg-sky-50">
            <Image src={profile.photoUrl} alt={`Foto de ${profile.name}`} fill priority className="object-cover" />
          </div>
        </div>

        <div className="min-w-0">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge variant="secondary">Perfil 360º</Badge>
                <Badge variant="outline">{profile.status}</Badge>
              </div>
              <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">{profile.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Matrícula {profile.enrollmentCode} · {profile.grade} · Turma {profile.classGroup} · {profile.shift}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="outline">
                <Icons.Phone className="size-4" />
                Contatar
              </Button>
              <Button type="button">
                <Icons.FileText className="size-4" />
                Relatório
              </Button>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <InfoItem label="Série" value={profile.grade} icon="GraduationCap" />
            <InfoItem label="Turma" value={profile.classGroup} icon="Users" />
            <InfoItem label="Turno" value={profile.shift} icon="SunMedium" />
            <InfoItem label="Nascimento" value={formatDate(profile.birthDate)} icon="Cake" />
          </div>
        </div>
      </div>
    </section>
  );
}

function TabsNav({
  activeTab,
  onChange
}: {
  activeTab: StudentProfileTabId;
  onChange: (tab: StudentProfileTabId) => void;
}) {
  return (
    <div className="rounded-lg border bg-white p-2 shadow-soft">
      <div className="flex gap-2 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = iconLibrary[tab.icon] ?? iconLibrary.Circle;
          const active = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={cn(
                "inline-flex h-10 shrink-0 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors",
                active ? "bg-primary text-primary-foreground" : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
              )}
            >
              <Icon className="size-4" />
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function DadosGeraisTab({ profile }: { profile: Student360Profile }) {
  return (
    <Section title="Dados Gerais" description="Identificação, endereço e contatos principais do estudante.">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        <InfoItem label="Nome" value={profile.name} icon="UserRound" />
        <InfoItem label="Matrícula" value={profile.enrollmentCode} icon="Hash" />
        <InfoItem label="Turma" value={profile.classGroup} icon="Users" />
        <InfoItem label="Série" value={profile.grade} icon="GraduationCap" />
        <InfoItem label="Turno" value={profile.shift} icon="Clock3" />
        <InfoItem label="Telefones" value={profile.phones.join(" / ")} icon="Phone" />
        <div className="md:col-span-2 xl:col-span-3">
          <InfoItem label="Endereço" value={profile.address} icon="MapPin" />
        </div>
      </div>
    </Section>
  );
}

function ResponsaveisTab({ profile }: { profile: Student360Profile }) {
  return (
    <Section title="Responsáveis" description="Contatos familiares vinculados ao estudante.">
      <div className="grid gap-3 lg:grid-cols-2">
        {profile.guardians.map((guardian) => (
          <RecordRow
            key={guardian.id}
            title={`${guardian.name} · ${guardian.relation}`}
            description={`${guardian.phone} · ${guardian.email}`}
            meta={guardian.address}
            badge={guardian.authorizedPickup ? "Retirada autorizada" : "Sem retirada"}
          />
        ))}
      </div>
    </Section>
  );
}

function FrequenciaTab({ profile }: { profile: Student360Profile }) {
  const present = profile.attendance.filter((record) => record.status === "Presente").length;
  const absent = profile.attendance.filter((record) => record.status === "Faltoso").length;
  const justified = profile.attendance.filter((record) => record.status === "Justificado").length;
  const percentage = Math.round((present / profile.attendance.length) * 100);

  return (
    <div className="space-y-4">
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <InfoItem label="Presenças" value={String(present)} icon="UserCheck" />
        <InfoItem label="Faltas" value={String(absent)} icon="UserX" />
        <InfoItem label="Justificadas" value={String(justified)} icon="FileCheck2" />
        <InfoItem label="Frequência" value={`${percentage}%`} icon="Activity" />
      </section>
      <Section title="Registros de Frequência">
        <div className="space-y-3">
          {profile.attendance.map((record) => (
            <RecordRow
              key={record.id}
              title={`${formatDate(record.date)} · ${record.component}`}
              description={record.notes}
              meta="Registro diário"
              badge={record.status}
              tone={record.status === "Faltoso" ? "destructive" : "secondary"}
            />
          ))}
        </div>
      </Section>
    </div>
  );
}

function NotasTab({ profile }: { profile: Student360Profile }) {
  return (
    <Section title="Notas" description="Desempenho por componente curricular.">
      <div className="space-y-3">
        {profile.grades.map((record) => (
          <RecordRow
            key={record.id}
            title={`${record.component} · ${record.cycle}`}
            description={`Nota: ${record.score.toLocaleString("pt-BR")}${
              record.recoveryScore ? ` · Recuperação: ${record.recoveryScore.toLocaleString("pt-BR")}` : ""
            }`}
            meta="Registro avaliativo"
            badge={record.status}
            tone={record.status === "Crítico" ? "destructive" : "secondary"}
          />
        ))}
      </div>
    </Section>
  );
}

function SimuladosTab({ profile }: { profile: Student360Profile }) {
  return (
    <Section title="Simulados" description="Resultados de avaliações diagnósticas e simulados.">
      <div className="space-y-3">
        {profile.simulations.map((record) => (
          <RecordRow
            key={record.id}
            title={`${record.name} · ${record.area}`}
            description={`${record.score}% de aproveitamento · Percentil ${record.percentile}`}
            meta={formatDate(record.date)}
            badge="Simulado"
          />
        ))}
      </div>
    </Section>
  );
}

function RecuperacaoTab({ profile }: { profile: Student360Profile }) {
  return (
    <Section title="Recuperação" description="Planos de intervenção e recuperação da aprendizagem.">
      <div className="space-y-3">
        {profile.recovery.map((record) => (
          <RecordRow
            key={record.id}
            title={record.component}
            description={record.plan}
            meta={`Prazo: ${formatDate(record.deadline)}`}
            badge={record.status}
          />
        ))}
      </div>
    </Section>
  );
}

function OcorrenciasTab({ profile }: { profile: Student360Profile }) {
  return (
    <Section title="Ocorrências" description="Registros pedagógicos, de convivência e acompanhamento.">
      <div className="space-y-3">
        {profile.occurrences.map((record) => (
          <RecordRow
            key={record.id}
            title={`${record.type} · ${record.responsible}`}
            description={record.description}
            meta={formatDate(record.date)}
            badge={record.severity}
            tone={record.severity === "Alta" ? "destructive" : "secondary"}
          />
        ))}
      </div>
    </Section>
  );
}

function AeeTab({ profile }: { profile: Student360Profile }) {
  return (
    <Section title="AEE" description="Atendimento Educacional Especializado e apoios planejados.">
      <div className="space-y-3">
        {profile.aee.map((record) => (
          <RecordRow
            key={record.id}
            title={`${record.support} · ${record.professional}`}
            description={record.notes}
            meta={formatDate(record.date)}
            badge="AEE"
          />
        ))}
      </div>
    </Section>
  );
}

function BuscaAtivaTab({ profile }: { profile: Student360Profile }) {
  return (
    <Section title="Busca Ativa" description="Histórico de contatos e ações de permanência escolar.">
      <div className="space-y-3">
        {profile.activeSearch.map((record) => (
          <RecordRow
            key={record.id}
            title={`${record.status} · ${record.channel}`}
            description={record.nextAction}
            meta={formatDate(record.date)}
            badge="Busca ativa"
          />
        ))}
      </div>
    </Section>
  );
}

function AtendimentosTab({ profile }: { profile: Student360Profile }) {
  return (
    <Section title="Atendimentos" description="Atendimentos realizados por setores da escola.">
      <div className="space-y-3">
        {profile.services.map((record) => (
          <RecordRow
            key={record.id}
            title={`${record.area} · ${record.professional}`}
            description={record.summary}
            meta={formatDate(record.date)}
            badge="Atendimento"
          />
        ))}
      </div>
    </Section>
  );
}

function LinhaTempoTab({ timeline }: { timeline: StudentTimelineEvent[] }) {
  return (
    <Section title="Linha do Tempo" description="Todos os registros escolares em ordem cronológica.">
      <div className="relative space-y-4 before:absolute before:bottom-0 before:left-4 before:top-0 before:w-px before:bg-border">
        {timeline.map((event) => (
          <div key={`${event.kind}-${event.id}`} className="relative pl-10">
            <span className={cn("absolute left-1.5 top-1 flex size-5 rounded-full border-4 border-white", timelineTone[event.kind])} />
            <div className="rounded-lg border bg-zinc-50 p-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-950">{event.title}</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{event.description}</p>
                </div>
                <Badge variant="outline" className="w-fit shrink-0">
                  {event.owner}
                </Badge>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function TabContent({
  activeTab,
  profile,
  timeline
}: {
  activeTab: StudentProfileTabId;
  profile: Student360Profile;
  timeline: StudentTimelineEvent[];
}) {
  if (activeTab === "dados") return <DadosGeraisTab profile={profile} />;
  if (activeTab === "responsaveis") return <ResponsaveisTab profile={profile} />;
  if (activeTab === "frequencia") return <FrequenciaTab profile={profile} />;
  if (activeTab === "notas") return <NotasTab profile={profile} />;
  if (activeTab === "simulados") return <SimuladosTab profile={profile} />;
  if (activeTab === "recuperacao") return <RecuperacaoTab profile={profile} />;
  if (activeTab === "ocorrencias") return <OcorrenciasTab profile={profile} />;
  if (activeTab === "aee") return <AeeTab profile={profile} />;
  if (activeTab === "busca-ativa") return <BuscaAtivaTab profile={profile} />;
  if (activeTab === "atendimentos") return <AtendimentosTab profile={profile} />;
  return <LinhaTempoTab timeline={timeline} />;
}

export function Student360ProfilePage({ studentId }: Student360ProfileProps) {
  const [activeTab, setActiveTab] = useState<StudentProfileTabId>("dados");
  const profile = useMemo(() => getStudentProfile(studentId), [studentId]);
  const timeline = useMemo(() => getStudentTimeline(profile), [profile]);

  return (
    <div className="space-y-6">
      <StudentHeader profile={profile} />
      <TabsNav activeTab={activeTab} onChange={setActiveTab} />
      <TabContent activeTab={activeTab} profile={profile} timeline={timeline} />
    </div>
  );
}
