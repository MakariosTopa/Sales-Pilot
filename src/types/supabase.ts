// TODO: This is a placeholder. Run supabase gen types typescript > src/types/supabase.ts to generate the actual types.

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          updated_at: string
          full_name: string
          phone: string
          role: "sales_rep" | "manager" | "admin"
          avatar_url: string | null
        }
        Insert: {
          id: string
          updated_at?: string
          full_name: string
          phone: string
          role?: "sales_rep" | "manager" | "admin"
          avatar_url?: string | null
        }
        Update: {
          id?: string
          updated_at?: string
          full_name?: string
          phone?: string
          role?: "sales_rep" | "manager" | "admin"
          avatar_url?: string | null
        }
      }
      clients: {
        Row: {
          id: number
          created_at: string
          updated_at: string
          name: string
          address: string
          governorate: string
          gps_lat: number | null
          gps_lon: number | null
          status: "active" | "inactive" | "prospect"
          sales_rep_id: string | null
        }
        Insert: {
          id?: number
          created_at?: string
          updated_at?: string
          name: string
          address: string
          governorate: string
          gps_lat?: number | null
          gps_lon?: number | null
          status?: "active" | "inactive" | "prospect"
          sales_rep_id?: string | null
        }
        Update: {
          id?: number
          created_at?: string
          updated_at?: string
          name?: string
          address?: string
          governorate?: string
          gps_lat?: number | null
          gps_lon?: number | null
          status?: "active" | "inactive" | "prospect"
          sales_rep_id?: string | null
        }
      }
      contacts: {
        Row: {
          id: number
          created_at: string
          updated_at: string
          client_id: number
          name: string
          job_title: string | null
          phone: string | null
          email: string | null
          is_primary: boolean
        }
        Insert: {
          id?: number
          created_at?: string
          updated_at?: string
          client_id: number
          name: string
          job_title?: string | null
          phone?: string | null
          email?: string | null
          is_primary?: boolean
        }
        Update: {
          id?: number
          created_at?: string
          updated_at?: string
          client_id?: number
          name?: string
          job_title?: string | null
          phone?: string | null
          email?: string | null
          is_primary?: boolean
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      client_status: "active" | "inactive" | "prospect"
      egyptian_governorate:
        | "Cairo"
        | "Giza"
        | "Alexandria"
        | "Dakahlia"
        | "Red Sea"
        | "Beheira"
        | "Faiyum"
        | "Gharbia"
        | "Ismailia"
        | "Menofia"
        | "Minya"
        | "Qaliubiya"
        | "New Valley"
        | "Suez"
        | "Aswan"
        | "Assiut"
        | "Beni Suef"
        | "Port Said"
        | "Damietta"
        | "Sharkia"
        | "Sohag"
        | "Kafr El Sheikh"
        | "Matrouh"
        | "Luxor"
        | "Qena"
        | "North Sinai"
        | "South Sinai"
      order_status: "pending" | "confirmed" | "in_transit" | "delivered" | "cancelled"
      payment_method: "cash" | "bank_transfer" | "cheque"
      user_role: "sales_rep" | "manager" | "admin"
      visit_status: "planned" | "completed" | "cancelled"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
