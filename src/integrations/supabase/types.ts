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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      blog_posts: {
        Row: {
          author: string
          category: string
          content_html: string
          created_at: string
          created_by: string | null
          excerpt: string
          featured_image: string
          id: string
          meta_description: string | null
          meta_title: string | null
          publish_at: string
          read_time: number
          slug: string
          status: string
          tags: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author?: string
          category?: string
          content_html?: string
          created_at?: string
          created_by?: string | null
          excerpt?: string
          featured_image?: string
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          publish_at?: string
          read_time?: number
          slug: string
          status?: string
          tags?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          author?: string
          category?: string
          content_html?: string
          created_at?: string
          created_by?: string | null
          excerpt?: string
          featured_image?: string
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          publish_at?: string
          read_time?: number
          slug?: string
          status?: string
          tags?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      blog_topic_queue: {
        Row: {
          category: string | null
          created_at: string
          featured_image: string | null
          generated_at: string | null
          generated_slug: string | null
          id: string
          internal_links: string[] | null
          outline: string | null
          primary_keyword: string | null
          priority: number
          status: string
          tags: string[] | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          featured_image?: string | null
          generated_at?: string | null
          generated_slug?: string | null
          id?: string
          internal_links?: string[] | null
          outline?: string | null
          primary_keyword?: string | null
          priority?: number
          status?: string
          tags?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          featured_image?: string | null
          generated_at?: string | null
          generated_slug?: string | null
          id?: string
          internal_links?: string[] | null
          outline?: string | null
          primary_keyword?: string | null
          priority?: number
          status?: string
          tags?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      brochure_leads: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
          phone: string | null
          source_page: string | null
          suburb: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          name: string
          phone?: string | null
          source_page?: string | null
          suburb?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
          phone?: string | null
          source_page?: string | null
          suburb?: string | null
        }
        Relationships: []
      }
      estimator_config: {
        Row: {
          config_key: string
          config_value: NonNullable<Json>
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          config_key: string
          config_value: NonNullable<Json>
          id?: string
          updated_at?: string
        }
        Update: {
          config_key?: string
          config_value?: NonNullable<Json>
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      estimator_leads: {
        Row: {
          address: string | null
          best_time: string | null
          consent: boolean | null
          contact_postcode: string | null
          contact_suburb: string | null
          created_at: string
          email: string
          estimate_high: number | null
          estimate_low: number | null
          first_name: string
          id: string
          in_service_area: boolean | null
          last_name: string
          lead_score: number | null
          mobile: string
          motorisation_interest: boolean | null
          notes: string | null
          postcode: string | null
          preferred_contact: string | null
          priorities: string[] | null
          project_type: string | null
          property_type: string | null
          recommended_products: string[] | null
          rooms: string[] | null
          selection_mode: string | null
          state: string | null
          suburb: string | null
          tags: string[] | null
          timeline: string | null
          window_count: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          best_time?: string | null
          consent?: boolean | null
          contact_postcode?: string | null
          contact_suburb?: string | null
          created_at?: string
          email: string
          estimate_high?: number | null
          estimate_low?: number | null
          first_name: string
          id?: string
          in_service_area?: boolean | null
          last_name: string
          lead_score?: number | null
          mobile: string
          motorisation_interest?: boolean | null
          notes?: string | null
          postcode?: string | null
          preferred_contact?: string | null
          priorities?: string[] | null
          project_type?: string | null
          property_type?: string | null
          recommended_products?: string[] | null
          rooms?: string[] | null
          selection_mode?: string | null
          state?: string | null
          suburb?: string | null
          tags?: string[] | null
          timeline?: string | null
          window_count?: string | null
        }
        Update: {
          address?: string | null
          best_time?: string | null
          consent?: boolean | null
          contact_postcode?: string | null
          contact_suburb?: string | null
          created_at?: string
          email?: string
          estimate_high?: number | null
          estimate_low?: number | null
          first_name?: string
          id?: string
          in_service_area?: boolean | null
          last_name?: string
          lead_score?: number | null
          mobile?: string
          motorisation_interest?: boolean | null
          notes?: string | null
          postcode?: string | null
          preferred_contact?: string | null
          priorities?: string[] | null
          project_type?: string | null
          property_type?: string | null
          recommended_products?: string[] | null
          rooms?: string[] | null
          selection_mode?: string | null
          state?: string | null
          suburb?: string | null
          tags?: string[] | null
          timeline?: string | null
          window_count?: string | null
        }
        Relationships: []
      }
      estimator_line_items: {
        Row: {
          access_difficulty: string | null
          area_name: string | null
          created_at: string
          estimate_high: number | null
          estimate_low: number | null
          fabric_tier: string | null
          height_mm: number | null
          id: string
          lead_id: string
          material_type: string | null
          motorised: boolean | null
          mount_type: string | null
          product_type: string | null
          quantity: number | null
          width_mm: number | null
          window_shape: string | null
        }
        ComputedFields: never
        Insert: {
          access_difficulty?: string | null
          area_name?: string | null
          created_at?: string
          estimate_high?: number | null
          estimate_low?: number | null
          fabric_tier?: string | null
          height_mm?: number | null
          id?: string
          lead_id: string
          material_type?: string | null
          motorised?: boolean | null
          mount_type?: string | null
          product_type?: string | null
          quantity?: number | null
          width_mm?: number | null
          window_shape?: string | null
        }
        Update: {
          access_difficulty?: string | null
          area_name?: string | null
          created_at?: string
          estimate_high?: number | null
          estimate_low?: number | null
          fabric_tier?: string | null
          height_mm?: number | null
          id?: string
          lead_id?: string
          material_type?: string | null
          motorised?: boolean | null
          mount_type?: string | null
          product_type?: string | null
          quantity?: number | null
          width_mm?: number | null
          window_shape?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "estimator_line_items_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "estimator_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      internal_cron_tokens: {
        Row: {
          created_at: string
          name: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          name: string
          token: string
        }
        Update: {
          created_at?: string
          name?: string
          token?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          created_at: string
          endpoint: string
          id: string
          ip_address: string
          request_count: number
          window_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          endpoint: string
          id?: string
          ip_address: string
          request_count?: number
          window_start?: string
        }
        Update: {
          created_at?: string
          endpoint?: string
          id?: string
          ip_address?: string
          request_count?: number
          window_start?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      check_rate_limit: {
        Args: {
          p_endpoint: string
          p_ip_address: string
          p_max_requests?: number
          p_window_seconds?: number
        }
        Returns: {
          current_count: number
          is_limited: boolean
          reset_time: string
        }[]
      }
      cleanup_old_rate_limits: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      run_daily_blog_publisher: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
