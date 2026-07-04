export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          role: string;
          avatar_url: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          email: string;
          role: string;
          avatar_url?: string | null;
          created_at?: string;
        };
        Update: {
          full_name?: string;
          email?: string;
          role?: string;
          avatar_url?: string | null;
        };
      };
      students: {
        Row: {
          id: string;
          full_name: string;
          photo_url: string | null;
          enrollment_code: string;
          grade: string;
          class_group: string;
          shift: string;
          birth_date: string | null;
          address: string | null;
          phone_numbers: string[];
          guardian_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          photo_url?: string | null;
          enrollment_code: string;
          grade: string;
          class_group: string;
          shift?: string;
          birth_date?: string | null;
          address?: string | null;
          phone_numbers?: string[];
          guardian_id?: string | null;
          created_at?: string;
        };
        Update: {
          full_name?: string;
          photo_url?: string | null;
          enrollment_code?: string;
          grade?: string;
          class_group?: string;
          shift?: string;
          birth_date?: string | null;
          address?: string | null;
          phone_numbers?: string[];
          guardian_id?: string | null;
        };
      };
      student_guardians: {
        Row: {
          id: string;
          student_id: string;
          profile_id: string | null;
          full_name: string;
          relation: string;
          phone: string;
          email: string | null;
          address: string | null;
          authorized_pickup: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          profile_id?: string | null;
          full_name: string;
          relation: string;
          phone: string;
          email?: string | null;
          address?: string | null;
          authorized_pickup?: boolean;
          created_at?: string;
        };
        Update: {
          profile_id?: string | null;
          full_name?: string;
          relation?: string;
          phone?: string;
          email?: string | null;
          address?: string | null;
          authorized_pickup?: boolean;
        };
      };
      learning_indicators: {
        Row: {
          id: string;
          student_id: string;
          component: string;
          knowledge_area: string | null;
          grade: string | null;
          class_group: string | null;
          score: number;
          previous_score: number | null;
          cycle: string;
          recorded_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          component: string;
          knowledge_area?: string | null;
          grade?: string | null;
          class_group?: string | null;
          score: number;
          previous_score?: number | null;
          cycle: string;
          recorded_at?: string;
        };
        Update: {
          component?: string;
          knowledge_area?: string | null;
          grade?: string | null;
          class_group?: string | null;
          score?: number;
          previous_score?: number | null;
          cycle?: string;
          recorded_at?: string;
        };
      };
      pedagogical_intervention_plans: {
        Row: {
          id: string;
          title: string;
          knowledge_area: string;
          target: string;
          action: string;
          owner: string;
          deadline: string | null;
          status: string;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          knowledge_area: string;
          target: string;
          action: string;
          owner: string;
          deadline?: string | null;
          status: string;
          created_by?: string | null;
          created_at?: string;
        };
        Update: {
          title?: string;
          knowledge_area?: string;
          target?: string;
          action?: string;
          owner?: string;
          deadline?: string | null;
          status?: string;
          created_by?: string | null;
        };
      };
      automatic_learning_reports: {
        Row: {
          id: string;
          title: string;
          description: string;
          frequency: string;
          status: string;
          last_generated_at: string | null;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          frequency: string;
          status: string;
          last_generated_at?: string | null;
          created_by?: string | null;
          created_at?: string;
        };
        Update: {
          title?: string;
          description?: string;
          frequency?: string;
          status?: string;
          last_generated_at?: string | null;
          created_by?: string | null;
        };
      };
      student_grades: {
        Row: {
          id: string;
          student_id: string;
          component: string;
          cycle: string;
          score: number;
          recovery_score: number | null;
          status: string;
          recorded_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          component: string;
          cycle: string;
          score: number;
          recovery_score?: number | null;
          status: string;
          recorded_at?: string;
        };
        Update: {
          component?: string;
          cycle?: string;
          score?: number;
          recovery_score?: number | null;
          status?: string;
          recorded_at?: string;
        };
      };
      student_simulations: {
        Row: {
          id: string;
          student_id: string;
          title: string;
          area: string;
          score: number;
          percentile: number | null;
          taken_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          title: string;
          area: string;
          score: number;
          percentile?: number | null;
          taken_at: string;
          created_at?: string;
        };
        Update: {
          title?: string;
          area?: string;
          score?: number;
          percentile?: number | null;
          taken_at?: string;
        };
      };
      student_recovery_plans: {
        Row: {
          id: string;
          student_id: string;
          component: string;
          status: string;
          plan: string;
          deadline: string | null;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          component: string;
          status: string;
          plan: string;
          deadline?: string | null;
          created_by?: string | null;
          created_at?: string;
        };
        Update: {
          component?: string;
          status?: string;
          plan?: string;
          deadline?: string | null;
          created_by?: string | null;
        };
      };
      student_occurrences: {
        Row: {
          id: string;
          student_id: string;
          occurrence_type: string;
          severity: string;
          description: string;
          responsible: string | null;
          occurred_at: string;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          occurrence_type: string;
          severity: string;
          description: string;
          responsible?: string | null;
          occurred_at?: string;
          created_by?: string | null;
          created_at?: string;
        };
        Update: {
          occurrence_type?: string;
          severity?: string;
          description?: string;
          responsible?: string | null;
          occurred_at?: string;
          created_by?: string | null;
        };
      };
      student_aee_records: {
        Row: {
          id: string;
          student_id: string;
          professional: string;
          support: string;
          notes: string | null;
          recorded_at: string;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          professional: string;
          support: string;
          notes?: string | null;
          recorded_at?: string;
          created_by?: string | null;
          created_at?: string;
        };
        Update: {
          professional?: string;
          support?: string;
          notes?: string | null;
          recorded_at?: string;
          created_by?: string | null;
        };
      };
      student_active_search_records: {
        Row: {
          id: string;
          student_id: string;
          channel: string;
          status: string;
          next_action: string | null;
          contacted_at: string;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          channel: string;
          status: string;
          next_action?: string | null;
          contacted_at?: string;
          created_by?: string | null;
          created_at?: string;
        };
        Update: {
          channel?: string;
          status?: string;
          next_action?: string | null;
          contacted_at?: string;
          created_by?: string | null;
        };
      };
      student_service_records: {
        Row: {
          id: string;
          student_id: string;
          area: string;
          professional: string;
          summary: string;
          serviced_at: string;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          area: string;
          professional: string;
          summary: string;
          serviced_at?: string;
          created_by?: string | null;
          created_at?: string;
        };
        Update: {
          area?: string;
          professional?: string;
          summary?: string;
          serviced_at?: string;
          created_by?: string | null;
        };
      };
      student_timeline_events: {
        Row: {
          id: string;
          student_id: string;
          event_kind: string;
          title: string;
          description: string | null;
          owner: string | null;
          occurred_at: string;
          source_table: string | null;
          source_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          event_kind: string;
          title: string;
          description?: string | null;
          owner?: string | null;
          occurred_at: string;
          source_table?: string | null;
          source_id?: string | null;
          created_at?: string;
        };
        Update: {
          event_kind?: string;
          title?: string;
          description?: string | null;
          owner?: string | null;
          occurred_at?: string;
          source_table?: string | null;
          source_id?: string | null;
        };
      };
      attendance_records: {
        Row: {
          id: string;
          student_id: string;
          class_date: string;
          status: "presente" | "ausente" | "justificado";
          recorded_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          class_date: string;
          status: "presente" | "ausente" | "justificado";
          recorded_by?: string | null;
          created_at?: string;
        };
        Update: {
          student_id?: string;
          class_date?: string;
          status?: "presente" | "ausente" | "justificado";
          recorded_by?: string | null;
        };
      };
      contact_logs: {
        Row: {
          id: string;
          student_id: string | null;
          profile_id: string | null;
          channel: string;
          subject: string;
          summary: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          student_id?: string | null;
          profile_id?: string | null;
          channel: string;
          subject: string;
          summary?: string | null;
          created_at?: string;
        };
        Update: {
          student_id?: string | null;
          profile_id?: string | null;
          channel?: string;
          subject?: string;
          summary?: string | null;
        };
      };
      school_events: {
        Row: {
          id: string;
          title: string;
          starts_at: string;
          ends_at: string | null;
          audience: string[];
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          starts_at: string;
          ends_at?: string | null;
          audience?: string[];
          created_by?: string | null;
          created_at?: string;
        };
        Update: {
          title?: string;
          starts_at?: string;
          ends_at?: string | null;
          audience?: string[];
          created_by?: string | null;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      app_role: "administrador" | "direcao" | "coordenacao" | "professor" | "secretaria" | "responsavel" | "estudante";
    };
    CompositeTypes: Record<string, never>;
  };
};
