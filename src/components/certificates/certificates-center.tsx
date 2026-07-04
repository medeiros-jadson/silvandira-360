"use client";

import { Award, FileDown, QrCode } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { certificateRecords, certificateTypes } from "@/data/certificates";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

function QrPreview({ code }: { code: string }) {
  return (
    <div className="grid size-24 grid-cols-6 gap-1 rounded-md border bg-white p-2" aria-label={`QR Code ${code}`}>
      {Array.from({ length: 36 }).map((_, index) => (
        <span key={index} className={(index + code.length) % 3 === 0 || index % 7 === 0 ? "bg-zinc-950" : "bg-zinc-100"} />
      ))}
    </div>
  );
}

export function CertificatesCenter() {
  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 38</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <Award className="size-4" />
                Central de Certificados
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Emissão automática de certificados em PDF com QR Code de validação.
            </h2>
          </div>
          <Button type="button" onClick={() => window.print()}>
            <FileDown className="size-4" />
            Gerar PDF
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-5">
        {certificateTypes.map((type) => (
          <Card key={type} className="bg-white">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{type}</p>
              <p className="mt-2 text-3xl font-semibold text-zinc-950">{certificateRecords.filter((item) => item.type === type).length}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        {certificateRecords.map((certificate) => (
          <Card key={certificate.id} className="bg-white">
            <CardHeader>
              <CardTitle>{certificate.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-zinc-950">{certificate.recipient}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{certificate.type} - {formatDate(certificate.issuedAt)}</p>
                  {certificate.workload ? <p className="mt-1 text-sm text-muted-foreground">Carga horária: {certificate.workload}h</p> : null}
                </div>
                <QrPreview code={certificate.qrCode} />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="secondary">{certificate.status}</Badge>
                <Badge variant="outline" className="gap-1">
                  <QrCode className="size-3" />
                  {certificate.qrCode}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
