import { Student360ProfilePage } from "@/components/student-profile/student-360-profile";

type Perfil360StudentPageProps = {
  params: Promise<{
    studentId: string;
  }>;
};

export default async function Perfil360StudentPage({ params }: Perfil360StudentPageProps) {
  const { studentId } = await params;

  return <Student360ProfilePage studentId={studentId} />;
}
