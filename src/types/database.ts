export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      contacts: {
        Row: {
          country: string | null;
          created_at: string;
          email_address: string | null;
          first_name: string | null;
          id: string;
          is_primary: boolean;
          job_title: string | null;
          language: string | null;
          last_name: string | null;
          legacy_reference: string | null;
          organization_id: string;
          sales_notes: string | null;
          source_row_id: string | null;
          state_city: string | null;
          updated_at: string;
          whatsapp: string | null;
        };
        ComputedFields: never;
        Insert: {
          country?: string | null;
          created_at?: string;
          email_address?: string | null;
          first_name?: string | null;
          id?: string;
          is_primary?: boolean;
          job_title?: string | null;
          language?: string | null;
          last_name?: string | null;
          legacy_reference?: string | null;
          organization_id: string;
          sales_notes?: string | null;
          source_row_id?: string | null;
          state_city?: string | null;
          updated_at?: string;
          whatsapp?: string | null;
        };
        Update: {
          country?: string | null;
          created_at?: string;
          email_address?: string | null;
          first_name?: string | null;
          id?: string;
          is_primary?: boolean;
          job_title?: string | null;
          language?: string | null;
          last_name?: string | null;
          legacy_reference?: string | null;
          organization_id?: string;
          sales_notes?: string | null;
          source_row_id?: string | null;
          state_city?: string | null;
          updated_at?: string;
          whatsapp?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "contacts_organization_id_fkey";
            columns: ["organization_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
        ];
      };
      events: {
        Row: {
          activity: string | null;
          category: string | null;
          created_at: string;
          description: string | null;
          destination: string | null;
          ends_on: string | null;
          id: string;
          legacy_reference: string | null;
          name: string;
          planning_notes: string | null;
          source_row_id: string | null;
          starts_on: string | null;
          updated_at: string;
          venue: string | null;
        };
        ComputedFields: never;
        Insert: {
          activity?: string | null;
          category?: string | null;
          created_at?: string;
          description?: string | null;
          destination?: string | null;
          ends_on?: string | null;
          id?: string;
          legacy_reference?: string | null;
          name: string;
          planning_notes?: string | null;
          source_row_id?: string | null;
          starts_on?: string | null;
          updated_at?: string;
          venue?: string | null;
        };
        Update: {
          activity?: string | null;
          category?: string | null;
          created_at?: string;
          description?: string | null;
          destination?: string | null;
          ends_on?: string | null;
          id?: string;
          legacy_reference?: string | null;
          name?: string;
          planning_notes?: string | null;
          source_row_id?: string | null;
          starts_on?: string | null;
          updated_at?: string;
          venue?: string | null;
        };
        Relationships: [];
      };
      inquiries: {
        Row: {
          advisor_id: string | null;
          advisor_name: string | null;
          agency_city: string | null;
          agency_country: string | null;
          agency_name: string | null;
          agent_email: string | null;
          agent_name: string | null;
          booking_date: string | null;
          business_type: string | null;
          city_of_event: string | null;
          contact_id: string | null;
          created_at: string;
          destination: string | null;
          event_id: string | null;
          event_name: string | null;
          execution_date: string | null;
          fit_or_group: string | null;
          gtse_invoice_number: string | null;
          id: string;
          inquiry_date: string | null;
          inquiry_number: string;
          last_updated_date: string | null;
          opportunity_id: string | null;
          organization_id: string | null;
          proposal_status: string;
          quantity: number | null;
          quantity_unit: string | null;
          reservations_owner_id: string | null;
          service_description: string | null;
          service_type_or_name: string | null;
          source_row_id: string | null;
          supplier_id: string | null;
          supplier_name: string | null;
          traveler_category: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          advisor_id?: string | null;
          advisor_name?: string | null;
          agency_city?: string | null;
          agency_country?: string | null;
          agency_name?: string | null;
          agent_email?: string | null;
          agent_name?: string | null;
          booking_date?: string | null;
          business_type?: string | null;
          city_of_event?: string | null;
          contact_id?: string | null;
          created_at?: string;
          destination?: string | null;
          event_id?: string | null;
          event_name?: string | null;
          execution_date?: string | null;
          fit_or_group?: string | null;
          gtse_invoice_number?: string | null;
          id?: string;
          inquiry_date?: string | null;
          inquiry_number: string;
          last_updated_date?: string | null;
          opportunity_id?: string | null;
          organization_id?: string | null;
          proposal_status?: string;
          quantity?: number | null;
          quantity_unit?: string | null;
          reservations_owner_id?: string | null;
          service_description?: string | null;
          service_type_or_name?: string | null;
          source_row_id?: string | null;
          supplier_id?: string | null;
          supplier_name?: string | null;
          traveler_category?: string | null;
          updated_at?: string;
        };
        Update: {
          advisor_id?: string | null;
          advisor_name?: string | null;
          agency_city?: string | null;
          agency_country?: string | null;
          agency_name?: string | null;
          agent_email?: string | null;
          agent_name?: string | null;
          booking_date?: string | null;
          business_type?: string | null;
          city_of_event?: string | null;
          contact_id?: string | null;
          created_at?: string;
          destination?: string | null;
          event_id?: string | null;
          event_name?: string | null;
          execution_date?: string | null;
          fit_or_group?: string | null;
          gtse_invoice_number?: string | null;
          id?: string;
          inquiry_date?: string | null;
          inquiry_number?: string;
          last_updated_date?: string | null;
          opportunity_id?: string | null;
          organization_id?: string | null;
          proposal_status?: string;
          quantity?: number | null;
          quantity_unit?: string | null;
          reservations_owner_id?: string | null;
          service_description?: string | null;
          service_type_or_name?: string | null;
          source_row_id?: string | null;
          supplier_id?: string | null;
          supplier_name?: string | null;
          traveler_category?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "inquiries_advisor_id_fkey";
            columns: ["advisor_id"];
            isOneToOne: false;
            referencedRelation: "staff_members";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "inquiries_contact_id_organization_id_fkey";
            columns: ["contact_id", "organization_id"];
            isOneToOne: false;
            referencedRelation: "contacts";
            referencedColumns: ["id", "organization_id"];
          },
          {
            foreignKeyName: "inquiries_event_id_fkey";
            columns: ["event_id"];
            isOneToOne: false;
            referencedRelation: "events";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "inquiries_opportunity_id_organization_id_fkey";
            columns: ["opportunity_id", "organization_id"];
            isOneToOne: false;
            referencedRelation: "opportunities";
            referencedColumns: ["id", "organization_id"];
          },
          {
            foreignKeyName: "inquiries_organization_id_fkey";
            columns: ["organization_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "inquiries_reservations_owner_id_fkey";
            columns: ["reservations_owner_id"];
            isOneToOne: false;
            referencedRelation: "staff_members";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "inquiries_supplier_id_fkey";
            columns: ["supplier_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
        ];
      };
      inquiry_financials: {
        Row: {
          created_at: string;
          currency: string | null;
          gtse_net_percentage: string | null;
          inquiry_id: string;
          legacy_client_price_cents: number | null;
          supplier_cost_to_gtse: string | null;
          total_cost_to_client: string | null;
          updated_at: string;
          utilidad: string | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          currency?: string | null;
          gtse_net_percentage?: string | null;
          inquiry_id: string;
          legacy_client_price_cents?: number | null;
          supplier_cost_to_gtse?: string | null;
          total_cost_to_client?: string | null;
          updated_at?: string;
          utilidad?: string | null;
        };
        Update: {
          created_at?: string;
          currency?: string | null;
          gtse_net_percentage?: string | null;
          inquiry_id?: string;
          legacy_client_price_cents?: number | null;
          supplier_cost_to_gtse?: string | null;
          total_cost_to_client?: string | null;
          updated_at?: string;
          utilidad?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "inquiry_financials_inquiry_id_fkey";
            columns: ["inquiry_id"];
            isOneToOne: true;
            referencedRelation: "inquiries";
            referencedColumns: ["id"];
          },
        ];
      };
      meeting_contacts: {
        Row: {
          contact_id: string;
          meeting_id: string;
          organization_id: string;
        };
        ComputedFields: never;
        Insert: {
          contact_id: string;
          meeting_id: string;
          organization_id: string;
        };
        Update: {
          contact_id?: string;
          meeting_id?: string;
          organization_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "meeting_contacts_contact_id_organization_id_fkey";
            columns: ["contact_id", "organization_id"];
            isOneToOne: false;
            referencedRelation: "contacts";
            referencedColumns: ["id", "organization_id"];
          },
          {
            foreignKeyName: "meeting_contacts_meeting_id_organization_id_fkey";
            columns: ["meeting_id", "organization_id"];
            isOneToOne: false;
            referencedRelation: "meetings";
            referencedColumns: ["id", "organization_id"];
          },
        ];
      };
      meetings: {
        Row: {
          booked_at: string;
          created_at: string;
          format: string | null;
          id: string;
          legacy_reference: string | null;
          next_steps: string | null;
          notes: string | null;
          opportunity_id: string | null;
          organization_id: string;
          owner_id: string;
          scheduled_at: string | null;
          status: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          booked_at: string;
          created_at?: string;
          format?: string | null;
          id?: string;
          legacy_reference?: string | null;
          next_steps?: string | null;
          notes?: string | null;
          opportunity_id?: string | null;
          organization_id: string;
          owner_id: string;
          scheduled_at?: string | null;
          status?: string;
          updated_at?: string;
        };
        Update: {
          booked_at?: string;
          created_at?: string;
          format?: string | null;
          id?: string;
          legacy_reference?: string | null;
          next_steps?: string | null;
          notes?: string | null;
          opportunity_id?: string | null;
          organization_id?: string;
          owner_id?: string;
          scheduled_at?: string | null;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "meetings_opportunity_id_organization_id_fkey";
            columns: ["opportunity_id", "organization_id"];
            isOneToOne: false;
            referencedRelation: "opportunities";
            referencedColumns: ["id", "organization_id"];
          },
          {
            foreignKeyName: "meetings_organization_id_fkey";
            columns: ["organization_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "meetings_owner_id_fkey";
            columns: ["owner_id"];
            isOneToOne: false;
            referencedRelation: "staff_members";
            referencedColumns: ["id"];
          },
        ];
      };
      opportunities: {
        Row: {
          contact_id: string | null;
          created_at: string;
          event_id: string | null;
          expected_travelers: number | null;
          id: string;
          legacy_reference: string | null;
          notes: string | null;
          organization_id: string;
          sales_owner_id: string | null;
          source_row_id: string | null;
          stage: string;
          title: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          contact_id?: string | null;
          created_at?: string;
          event_id?: string | null;
          expected_travelers?: number | null;
          id?: string;
          legacy_reference?: string | null;
          notes?: string | null;
          organization_id: string;
          sales_owner_id?: string | null;
          source_row_id?: string | null;
          stage?: string;
          title: string;
          updated_at?: string;
        };
        Update: {
          contact_id?: string | null;
          created_at?: string;
          event_id?: string | null;
          expected_travelers?: number | null;
          id?: string;
          legacy_reference?: string | null;
          notes?: string | null;
          organization_id?: string;
          sales_owner_id?: string | null;
          source_row_id?: string | null;
          stage?: string;
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "opportunities_contact_id_organization_id_fkey";
            columns: ["contact_id", "organization_id"];
            isOneToOne: false;
            referencedRelation: "contacts";
            referencedColumns: ["id", "organization_id"];
          },
          {
            foreignKeyName: "opportunities_event_id_fkey";
            columns: ["event_id"];
            isOneToOne: false;
            referencedRelation: "events";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "opportunities_organization_id_fkey";
            columns: ["organization_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "opportunities_sales_owner_id_fkey";
            columns: ["sales_owner_id"];
            isOneToOne: false;
            referencedRelation: "staff_members";
            referencedColumns: ["id"];
          },
        ];
      };
      organization_roles: {
        Row: {
          created_at: string;
          directory_role: string;
          organization_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          directory_role: string;
          organization_id: string;
        };
        Update: {
          created_at?: string;
          directory_role?: string;
          organization_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "organization_roles_organization_id_fkey";
            columns: ["organization_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
        ];
      };
      organizations: {
        Row: {
          account_focus: string;
          acquisition_source: string | null;
          assigned_sales_owner_id: string | null;
          company: string;
          company_description: string | null;
          country: string | null;
          created_at: string;
          id: string;
          legacy_reference: string | null;
          organization_type: string | null;
          region: string | null;
          sales_notes: string | null;
          source_row_id: string | null;
          state_city: string | null;
          supplier_category: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          account_focus?: string;
          acquisition_source?: string | null;
          assigned_sales_owner_id?: string | null;
          company: string;
          company_description?: string | null;
          country?: string | null;
          created_at?: string;
          id?: string;
          legacy_reference?: string | null;
          organization_type?: string | null;
          region?: string | null;
          sales_notes?: string | null;
          source_row_id?: string | null;
          state_city?: string | null;
          supplier_category?: string | null;
          updated_at?: string;
        };
        Update: {
          account_focus?: string;
          acquisition_source?: string | null;
          assigned_sales_owner_id?: string | null;
          company?: string;
          company_description?: string | null;
          country?: string | null;
          created_at?: string;
          id?: string;
          legacy_reference?: string | null;
          organization_type?: string | null;
          region?: string | null;
          sales_notes?: string | null;
          source_row_id?: string | null;
          state_city?: string | null;
          supplier_category?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "organizations_assigned_sales_owner_id_fkey";
            columns: ["assigned_sales_owner_id"];
            isOneToOne: false;
            referencedRelation: "staff_members";
            referencedColumns: ["id"];
          },
        ];
      };
      sales_activities: {
        Row: {
          channel: string | null;
          created_at: string;
          due_at: string | null;
          id: string;
          kind: string;
          legacy_reference: string | null;
          meeting_id: string | null;
          next_action: string | null;
          occurred_at: string;
          opportunity_id: string | null;
          organization_id: string;
          owner_id: string;
          response_received: boolean | null;
          source_row_id: string | null;
          summary: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          channel?: string | null;
          created_at?: string;
          due_at?: string | null;
          id?: string;
          kind: string;
          legacy_reference?: string | null;
          meeting_id?: string | null;
          next_action?: string | null;
          occurred_at: string;
          opportunity_id?: string | null;
          organization_id: string;
          owner_id: string;
          response_received?: boolean | null;
          source_row_id?: string | null;
          summary?: string | null;
          updated_at?: string;
        };
        Update: {
          channel?: string | null;
          created_at?: string;
          due_at?: string | null;
          id?: string;
          kind?: string;
          legacy_reference?: string | null;
          meeting_id?: string | null;
          next_action?: string | null;
          occurred_at?: string;
          opportunity_id?: string | null;
          organization_id?: string;
          owner_id?: string;
          response_received?: boolean | null;
          source_row_id?: string | null;
          summary?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "sales_activities_meeting_id_organization_id_fkey";
            columns: ["meeting_id", "organization_id"];
            isOneToOne: false;
            referencedRelation: "meetings";
            referencedColumns: ["id", "organization_id"];
          },
          {
            foreignKeyName: "sales_activities_opportunity_id_organization_id_fkey";
            columns: ["opportunity_id", "organization_id"];
            isOneToOne: false;
            referencedRelation: "opportunities";
            referencedColumns: ["id", "organization_id"];
          },
          {
            foreignKeyName: "sales_activities_organization_id_fkey";
            columns: ["organization_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "sales_activities_owner_id_fkey";
            columns: ["owner_id"];
            isOneToOne: false;
            referencedRelation: "staff_members";
            referencedColumns: ["id"];
          },
        ];
      };
      staff_members: {
        Row: {
          auth_user_id: string | null;
          created_at: string;
          display_name: string;
          email: string | null;
          id: string;
          is_active: boolean;
          legacy_reference: string | null;
          role: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          auth_user_id?: string | null;
          created_at?: string;
          display_name: string;
          email?: string | null;
          id?: string;
          is_active?: boolean;
          legacy_reference?: string | null;
          role?: string;
          updated_at?: string;
        };
        Update: {
          auth_user_id?: string | null;
          created_at?: string;
          display_name?: string;
          email?: string | null;
          id?: string;
          is_active?: boolean;
          legacy_reference?: string | null;
          role?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      supplier_costs: {
        Row: {
          amount_supplied: string | null;
          created_at: string;
          currency: string | null;
          description: string | null;
          id: string;
          inquiry_id: string;
          legacy_amount_cents: number | null;
          source_row_id: string | null;
          supplier_id: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          amount_supplied?: string | null;
          created_at?: string;
          currency?: string | null;
          description?: string | null;
          id?: string;
          inquiry_id: string;
          legacy_amount_cents?: number | null;
          source_row_id?: string | null;
          supplier_id?: string | null;
          updated_at?: string;
        };
        Update: {
          amount_supplied?: string | null;
          created_at?: string;
          currency?: string | null;
          description?: string | null;
          id?: string;
          inquiry_id?: string;
          legacy_amount_cents?: number | null;
          source_row_id?: string | null;
          supplier_id?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "supplier_costs_inquiry_id_fkey";
            columns: ["inquiry_id"];
            isOneToOne: false;
            referencedRelation: "inquiries";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "supplier_costs_supplier_id_fkey";
            columns: ["supplier_id"];
            isOneToOne: false;
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      reservations_log: {
        Row: {
          "# OF TICKETS OR PASSENGERS": number | null;
          ADVISOR: string | null;
          "Agency City": string | null;
          "Agency Country": string | null;
          "Agency Name": string | null;
          "Agent Email": string | null;
          "Agent Name": string | null;
          "CITY OF EVENT": string | null;
          "DATE OF BOOKING - Month/ Day / Year": string | null;
          "DATE OF INQUIRY - Month/ Day / Year": string | null;
          "Execution Date for Event or Travel - Month/ Day / Year":
            string | null;
          "FIT OR GROUP": string | null;
          "GTSE Invoice Number": string | null;
          "GTSE NET % of price over margin": string | null;
          "Inquiry #": string;
          "Proposal Status": string;
          "Service Description": string | null;
          "Supplier Cost to GTSE (Including any credit card fees etc.)":
            string | null;
          "Supplier Name": string | null;
          "Total Cost to Client": string | null;
          "Type of Business": string | null;
          "Type of service or name": string | null;
          UTILIDAD: string | null;
        };
        ComputedFields: never;
        Relationships: [];
      };
      sales_client_list: {
        Row: {
          COMPANY: string;
          COUNTRY: string | null;
          "Description of the Company (AI)": string | null;
          "EMAIL ADDRESS": string | null;
          "ENG / SPA": string | null;
          "FIRST NAME": string | null;
          "JOB TITLE": string | null;
          "LAST NAME": string | null;
          "SALES NOTES": string | null;
          "STATE / CITY": string | null;
          WHATSAPP: string | null;
        };
        ComputedFields: never;
        Relationships: [];
      };
      supplier_partner_details: {
        Row: {
          COMPANY: string;
          COUNTRY: string | null;
          "Description of the Company (AI)": string | null;
          "EMAIL ADDRESS": string | null;
          "ENG / SPA": string | null;
          "FIRST NAME": string | null;
          "JOB TITLE": string | null;
          "LAST NAME": string | null;
          "SALES NOTES": string | null;
          "STATE / CITY": string | null;
          WHATSAPP: string | null;
        };
        ComputedFields: never;
        Relationships: [];
      };
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
