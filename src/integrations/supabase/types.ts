export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      admin_allowlist: {
        Row: {
          created_at: string
          email: string
          enabled: boolean
        }
        Insert: {
          created_at?: string
          email: string
          enabled?: boolean
        }
        Update: {
          created_at?: string
          email?: string
          enabled?: boolean
        }
        Relationships: []
      }
      contact_rate_limits: {
        Row: {
          client_hash: string
          request_count: number
          window_started_at: string
        }
        Insert: {
          client_hash: string
          request_count?: number
          window_started_at: string
        }
        Update: {
          client_hash?: string
          request_count?: number
          window_started_at?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          created_at: string
          email: string | null
          id: string
          message: string
          name: string
          phone: string
          status: string
          subject: string
          website: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          message: string
          name: string
          phone: string
          status?: string
          subject: string
          website?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          message?: string
          name?: string
          phone?: string
          status?: string
          subject?: string
          website?: string
        }
        Relationships: []
      }
      events: {
        Row: {
          category: string
          created_at: string
          description_en: string
          description_hi: string
          event_date: string | null
          featured_image: string | null
          id: string
          location: string
          published: boolean
          title_en: string
          title_hi: string
          updated_at: string
        }
        Insert: {
          category?: string
          created_at?: string
          description_en?: string
          description_hi?: string
          event_date?: string | null
          featured_image?: string | null
          id?: string
          location?: string
          published?: boolean
          title_en: string
          title_hi: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          description_en?: string
          description_hi?: string
          event_date?: string | null
          featured_image?: string | null
          id?: string
          location?: string
          published?: boolean
          title_en?: string
          title_hi?: string
          updated_at?: string
        }
        Relationships: []
      }
      gallery: {
        Row: {
          alt_text_en: string
          alt_text_hi: string
          category: string
          created_at: string
          description_en: string
          description_hi: string
          display_order: number
          event_date: string | null
          id: string
          image_url: string | null
          media_type: string
          published: boolean
          title_en: string
          title_hi: string
          updated_at: string
          video_url: string | null
        }
        Insert: {
          alt_text_en?: string
          alt_text_hi?: string
          category: string
          created_at?: string
          description_en?: string
          description_hi?: string
          display_order?: number
          event_date?: string | null
          id?: string
          image_url?: string | null
          media_type?: string
          published?: boolean
          title_en?: string
          title_hi?: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          alt_text_en?: string
          alt_text_hi?: string
          category?: string
          created_at?: string
          description_en?: string
          description_hi?: string
          display_order?: number
          event_date?: string | null
          id?: string
          image_url?: string | null
          media_type?: string
          published?: boolean
          title_en?: string
          title_hi?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: []
      }
      initiatives: {
        Row: {
          category: string
          created_at: string
          description_en: string
          description_hi: string
          display_order: number
          id: string
          image_url: string | null
          published: boolean
          title_en: string
          title_hi: string
          updated_at: string
        }
        Insert: {
          category: string
          created_at?: string
          description_en?: string
          description_hi?: string
          display_order?: number
          id?: string
          image_url?: string | null
          published?: boolean
          title_en: string
          title_hi: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          description_en?: string
          description_hi?: string
          display_order?: number
          id?: string
          image_url?: string | null
          published?: boolean
          title_en?: string
          title_hi?: string
          updated_at?: string
        }
        Relationships: []
      }
      news: {
        Row: {
          author: string
          category: string
          content_en: string
          content_hi: string
          created_at: string
          excerpt_en: string
          excerpt_hi: string
          featured_image: string | null
          id: string
          language: string
          published_at: string | null
          seo_description_en: string
          seo_description_hi: string
          seo_title_en: string
          seo_title_hi: string
          slug: string
          status: string
          title_en: string
          title_hi: string
          updated_at: string
        }
        Insert: {
          author?: string
          category: string
          content_en?: string
          content_hi?: string
          created_at?: string
          excerpt_en?: string
          excerpt_hi?: string
          featured_image?: string | null
          id?: string
          language?: string
          published_at?: string | null
          seo_description_en?: string
          seo_description_hi?: string
          seo_title_en?: string
          seo_title_hi?: string
          slug: string
          status?: string
          title_en: string
          title_hi: string
          updated_at?: string
        }
        Update: {
          author?: string
          category?: string
          content_en?: string
          content_hi?: string
          created_at?: string
          excerpt_en?: string
          excerpt_hi?: string
          featured_image?: string | null
          id?: string
          language?: string
          published_at?: string | null
          seo_description_en?: string
          seo_description_hi?: string
          seo_title_en?: string
          seo_title_hi?: string
          slug?: string
          status?: string
          title_en?: string
          title_hi?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          biography_en: string
          biography_hi: string
          contact_email: string | null
          contact_phone: string | null
          early_life_en: string
          early_life_hi: string
          education: string | null
          education_en: string
          education_hi: string
          id: string
          institutional_experience_en: string
          institutional_experience_hi: string
          name_en: string
          name_hi: string
          office_address: string | null
          profile_image: string | null
          profile_key: string
          public_designations: string[]
          public_life_entry_en: string
          public_life_entry_hi: string
          published: boolean
          social_engagement_en: string
          social_engagement_hi: string
          social_links: Json
          updated_at: string
          vision_en: string
          vision_hi: string
        }
        Insert: {
          biography_en?: string
          biography_hi?: string
          contact_email?: string | null
          contact_phone?: string | null
          early_life_en?: string
          early_life_hi?: string
          education?: string | null
          education_en?: string
          education_hi?: string
          id?: string
          institutional_experience_en?: string
          institutional_experience_hi?: string
          name_en?: string
          name_hi?: string
          office_address?: string | null
          profile_image?: string | null
          profile_key?: string
          public_designations?: string[]
          public_life_entry_en?: string
          public_life_entry_hi?: string
          published?: boolean
          social_engagement_en?: string
          social_engagement_hi?: string
          social_links?: Json
          updated_at?: string
          vision_en?: string
          vision_hi?: string
        }
        Update: {
          biography_en?: string
          biography_hi?: string
          contact_email?: string | null
          contact_phone?: string | null
          early_life_en?: string
          early_life_hi?: string
          education?: string | null
          education_en?: string
          education_hi?: string
          id?: string
          institutional_experience_en?: string
          institutional_experience_hi?: string
          name_en?: string
          name_hi?: string
          office_address?: string | null
          profile_image?: string | null
          profile_key?: string
          public_designations?: string[]
          public_life_entry_en?: string
          public_life_entry_hi?: string
          published?: boolean
          social_engagement_en?: string
          social_engagement_hi?: string
          social_links?: Json
          updated_at?: string
          vision_en?: string
          vision_hi?: string
        }
        Relationships: []
      }
      public_statements: {
        Row: {
          content_en: string
          content_hi: string
          id: string
          published: boolean
          published_at: string | null
          title_en: string
          title_hi: string
          updated_at: string
        }
        Insert: {
          content_en: string
          content_hi: string
          id?: string
          published?: boolean
          published_at?: string | null
          title_en?: string
          title_hi?: string
          updated_at?: string
        }
        Update: {
          content_en?: string
          content_hi?: string
          id?: string
          published?: boolean
          published_at?: string | null
          title_en?: string
          title_hi?: string
          updated_at?: string
        }
        Relationships: []
      }
      timeline: {
        Row: {
          created_at: string
          description_en: string
          description_hi: string
          display_order: number
          id: string
          image_url: string | null
          published: boolean
          title_en: string
          title_hi: string
          updated_at: string
          year: string
        }
        Insert: {
          created_at?: string
          description_en?: string
          description_hi?: string
          display_order?: number
          id?: string
          image_url?: string | null
          published?: boolean
          title_en: string
          title_hi: string
          updated_at?: string
          year: string
        }
        Update: {
          created_at?: string
          description_en?: string
          description_hi?: string
          display_order?: number
          id?: string
          image_url?: string | null
          published?: boolean
          title_en?: string
          title_hi?: string
          updated_at?: string
          year?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      website_settings: {
        Row: {
          is_public: boolean
          setting_key: string
          updated_at: string
          value: Json
        }
        Insert: {
          is_public?: boolean
          setting_key: string
          updated_at?: string
          value?: Json
        }
        Update: {
          is_public?: boolean
          setting_key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin"],
    },
  },
} as const
