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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      activity_logs: {
        Row: {
          activity_type: Database["public"]["Enums"]["activity_type"]
          created_at: string
          description: string
          entity_id: string | null
          entity_reference: string | null
          entity_type: string
          id: string
          ip_address: string | null
          new_data: Json | null
          old_data: Json | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_type: Database["public"]["Enums"]["activity_type"]
          created_at?: string
          description: string
          entity_id?: string | null
          entity_reference?: string | null
          entity_type: string
          id?: string
          ip_address?: string | null
          new_data?: Json | null
          old_data?: Json | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          activity_type?: Database["public"]["Enums"]["activity_type"]
          created_at?: string
          description?: string
          entity_id?: string | null
          entity_reference?: string | null
          entity_type?: string
          id?: string
          ip_address?: string | null
          new_data?: Json | null
          old_data?: Json | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      airport_transfer_slabs: {
        Row: {
          created_at: string
          id: string
          is_active: boolean | null
          max_km: number
          price: number
          vehicle_type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          max_km: number
          price: number
          vehicle_type: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          max_km?: number
          price?: number
          vehicle_type?: string
        }
        Relationships: []
      }
      bookings: {
        Row: {
          adults: number
          attribution: Json | null
          bags_15kg: number
          bags_23kg: number
          base_fare: number
          booking_reference: string
          cab_number: string | null
          cancellation_remarks: string | null
          cancelled_by: string | null
          child_seat_charge: number | null
          client_submission_token: string | null
          coupon_code: string | null
          created_at: string | null
          customer_address: string | null
          customer_email: string
          customer_name: string
          customer_notes: string | null
          customer_phone: string
          deleted_at: string | null
          discount_amount: number | null
          distance_km: number | null
          driver_allowance: number | null
          driver_eta: string | null
          driver_name: string | null
          driver_notes: string | null
          driver_phone: string | null
          driver_vehicle_number: string | null
          dropoff_locations: NonNullable<Json>
          edit_history: Json | null
          edit_remarks: string | null
          edited_at: string | null
          edited_by: string | null
          email_sent_at: string | null
          extra_baggage_charge: number | null
          fare_confirmed_at: string | null
          fare_confirmed_by: string | null
          id: string
          internal_notes: string | null
          invoice_sent: boolean | null
          invoice_sent_at: string | null
          kids: number
          manual_adjustment: number | null
          night_surcharge: number | null
          notification_token: string | null
          paid_amount: number | null
          parking_charges: number | null
          payment_method: string | null
          payment_notes: string | null
          payment_status: string | null
          payment_transaction_id: string | null
          pending_alert_stages: NonNullable<Json>
          pickup_date: string
          pickup_locations: NonNullable<Json>
          pickup_time: string
          refund_amount: number | null
          reminder_sent: boolean | null
          service_type: Database["public"]["Enums"]["service_type"]
          sms_sent_at: string | null
          special_notes: string | null
          status: Database["public"]["Enums"]["booking_status"] | null
          tax_amount: number | null
          toll_charges: number | null
          total_fare: number
          updated_at: string | null
          user_id: string | null
          vehicle_id: string | null
          waiting_charges: number | null
        }
        ComputedFields: never
        Insert: {
          adults?: number
          attribution?: Json | null
          bags_15kg?: number
          bags_23kg?: number
          base_fare: number
          booking_reference: string
          cab_number?: string | null
          cancellation_remarks?: string | null
          cancelled_by?: string | null
          child_seat_charge?: number | null
          client_submission_token?: string | null
          coupon_code?: string | null
          created_at?: string | null
          customer_address?: string | null
          customer_email: string
          customer_name: string
          customer_notes?: string | null
          customer_phone: string
          deleted_at?: string | null
          discount_amount?: number | null
          distance_km?: number | null
          driver_allowance?: number | null
          driver_eta?: string | null
          driver_name?: string | null
          driver_notes?: string | null
          driver_phone?: string | null
          driver_vehicle_number?: string | null
          dropoff_locations: NonNullable<Json>
          edit_history?: Json | null
          edit_remarks?: string | null
          edited_at?: string | null
          edited_by?: string | null
          email_sent_at?: string | null
          extra_baggage_charge?: number | null
          fare_confirmed_at?: string | null
          fare_confirmed_by?: string | null
          id?: string
          internal_notes?: string | null
          invoice_sent?: boolean | null
          invoice_sent_at?: string | null
          kids?: number
          manual_adjustment?: number | null
          night_surcharge?: number | null
          notification_token?: string | null
          paid_amount?: number | null
          parking_charges?: number | null
          payment_method?: string | null
          payment_notes?: string | null
          payment_status?: string | null
          payment_transaction_id?: string | null
          pending_alert_stages?: NonNullable<Json>
          pickup_date: string
          pickup_locations: NonNullable<Json>
          pickup_time: string
          refund_amount?: number | null
          reminder_sent?: boolean | null
          service_type: Database["public"]["Enums"]["service_type"]
          sms_sent_at?: string | null
          special_notes?: string | null
          status?: Database["public"]["Enums"]["booking_status"] | null
          tax_amount?: number | null
          toll_charges?: number | null
          total_fare: number
          updated_at?: string | null
          user_id?: string | null
          vehicle_id?: string | null
          waiting_charges?: number | null
        }
        Update: {
          adults?: number
          attribution?: Json | null
          bags_15kg?: number
          bags_23kg?: number
          base_fare?: number
          booking_reference?: string
          cab_number?: string | null
          cancellation_remarks?: string | null
          cancelled_by?: string | null
          child_seat_charge?: number | null
          client_submission_token?: string | null
          coupon_code?: string | null
          created_at?: string | null
          customer_address?: string | null
          customer_email?: string
          customer_name?: string
          customer_notes?: string | null
          customer_phone?: string
          deleted_at?: string | null
          discount_amount?: number | null
          distance_km?: number | null
          driver_allowance?: number | null
          driver_eta?: string | null
          driver_name?: string | null
          driver_notes?: string | null
          driver_phone?: string | null
          driver_vehicle_number?: string | null
          dropoff_locations?: NonNullable<Json>
          edit_history?: Json | null
          edit_remarks?: string | null
          edited_at?: string | null
          edited_by?: string | null
          email_sent_at?: string | null
          extra_baggage_charge?: number | null
          fare_confirmed_at?: string | null
          fare_confirmed_by?: string | null
          id?: string
          internal_notes?: string | null
          invoice_sent?: boolean | null
          invoice_sent_at?: string | null
          kids?: number
          manual_adjustment?: number | null
          night_surcharge?: number | null
          notification_token?: string | null
          paid_amount?: number | null
          parking_charges?: number | null
          payment_method?: string | null
          payment_notes?: string | null
          payment_status?: string | null
          payment_transaction_id?: string | null
          pending_alert_stages?: NonNullable<Json>
          pickup_date?: string
          pickup_locations?: NonNullable<Json>
          pickup_time?: string
          refund_amount?: number | null
          reminder_sent?: boolean | null
          service_type?: Database["public"]["Enums"]["service_type"]
          sms_sent_at?: string | null
          special_notes?: string | null
          status?: Database["public"]["Enums"]["booking_status"] | null
          tax_amount?: number | null
          toll_charges?: number | null
          total_fare?: number
          updated_at?: string | null
          user_id?: string | null
          vehicle_id?: string | null
          waiting_charges?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "bookings_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_enquiries: {
        Row: {
          attribution: Json | null
          created_at: string
          email: string
          email_error: string | null
          email_status: string
          id: string
          message: string
          name: string
          phone: string
        }
        ComputedFields: never
        Insert: {
          attribution?: Json | null
          created_at?: string
          email: string
          email_error?: string | null
          email_status?: string
          id?: string
          message: string
          name: string
          phone: string
        }
        Update: {
          attribution?: Json | null
          created_at?: string
          email?: string
          email_error?: string | null
          email_status?: string
          id?: string
          message?: string
          name?: string
          phone?: string
        }
        Relationships: []
      }
      daily_visitors: {
        Row: {
          id: string
          visit_count: number
          visit_date: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          visit_count?: number
          visit_date?: string
        }
        Update: {
          id?: string
          visit_count?: number
          visit_date?: string
        }
        Relationships: []
      }
      driver_fleet: {
        Row: {
          active: boolean
          created_at: string
          id: string
          last_used_at: string | null
          name: string
          notes: string | null
          phone: string
          updated_at: string
          vehicle_number: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          last_used_at?: string | null
          name: string
          notes?: string | null
          phone: string
          updated_at?: string
          vehicle_number?: string | null
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          last_used_at?: string | null
          name?: string
          notes?: string | null
          phone?: string
          updated_at?: string
          vehicle_number?: string | null
        }
        Relationships: []
      }
      leads: {
        Row: {
          assigned_to: string | null
          contact_method: string
          created_at: string
          currency: string
          drop_location: string | null
          email: string | null
          email_error: string | null
          email_status: string
          fbclid: string | null
          follow_up_notes: string | null
          gclid: string | null
          id: string
          landing_page: string | null
          last_contacted_at: string | null
          lead_reference: string
          lead_status: string
          lost_reason: string | null
          message: string | null
          name: string
          notification_token: string | null
          page_path: string | null
          phone: string
          pickup: string | null
          quote_snapshot: Json | null
          quoted_amount: number | null
          referrer_url: string | null
          route_id: string | null
          service_type: string | null
          travel_date: string | null
          travel_time: string | null
          updated_at: string
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
          vehicle: string | null
          whatsapp_error: string | null
          whatsapp_status: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          contact_method: string
          created_at?: string
          currency?: string
          drop_location?: string | null
          email?: string | null
          email_error?: string | null
          email_status?: string
          fbclid?: string | null
          follow_up_notes?: string | null
          gclid?: string | null
          id?: string
          landing_page?: string | null
          last_contacted_at?: string | null
          lead_reference: string
          lead_status?: string
          lost_reason?: string | null
          message?: string | null
          name: string
          notification_token?: string | null
          page_path?: string | null
          phone: string
          pickup?: string | null
          quote_snapshot?: Json | null
          quoted_amount?: number | null
          referrer_url?: string | null
          route_id?: string | null
          service_type?: string | null
          travel_date?: string | null
          travel_time?: string | null
          updated_at?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          vehicle?: string | null
          whatsapp_error?: string | null
          whatsapp_status?: string
        }
        Update: {
          assigned_to?: string | null
          contact_method?: string
          created_at?: string
          currency?: string
          drop_location?: string | null
          email?: string | null
          email_error?: string | null
          email_status?: string
          fbclid?: string | null
          follow_up_notes?: string | null
          gclid?: string | null
          id?: string
          landing_page?: string | null
          last_contacted_at?: string | null
          lead_reference?: string
          lead_status?: string
          lost_reason?: string | null
          message?: string | null
          name?: string
          notification_token?: string | null
          page_path?: string | null
          phone?: string
          pickup?: string | null
          quote_snapshot?: Json | null
          quoted_amount?: number | null
          referrer_url?: string | null
          route_id?: string | null
          service_type?: string | null
          travel_date?: string | null
          travel_time?: string | null
          updated_at?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          vehicle?: string | null
          whatsapp_error?: string | null
          whatsapp_status?: string
        }
        Relationships: []
      }
      local_rental_packages: {
        Row: {
          created_at: string
          hours: number
          id: string
          is_active: boolean | null
          km_limit: number
          maxi_cab_price: number
          package_key: string
          sedan_price: number
          sort_order: number | null
          suv_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          hours: number
          id?: string
          is_active?: boolean | null
          km_limit: number
          maxi_cab_price: number
          package_key: string
          sedan_price: number
          sort_order?: number | null
          suv_price: number
        }
        Update: {
          created_at?: string
          hours?: number
          id?: string
          is_active?: boolean | null
          km_limit?: number
          maxi_cab_price?: number
          package_key?: string
          sedan_price?: number
          sort_order?: number | null
          suv_price?: number
        }
        Relationships: []
      }
      outstation_pricing: {
        Row: {
          created_at: string
          driver_bata: number
          force_round_trip: boolean
          garage_buffer_km: number
          id: string
          is_active: boolean | null
          margin: number
          min_billable_km: number
          min_km_per_day: number
          per_km: number
          trip_type: string
          updated_at: string
          vehicle_type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          driver_bata: number
          force_round_trip?: boolean
          garage_buffer_km?: number
          id?: string
          is_active?: boolean | null
          margin?: number
          min_billable_km?: number
          min_km_per_day?: number
          per_km?: number
          trip_type: string
          updated_at?: string
          vehicle_type: string
        }
        Update: {
          created_at?: string
          driver_bata?: number
          force_round_trip?: boolean
          garage_buffer_km?: number
          id?: string
          is_active?: boolean | null
          margin?: number
          min_billable_km?: number
          min_km_per_day?: number
          per_km?: number
          trip_type?: string
          updated_at?: string
          vehicle_type?: string
        }
        Relationships: []
      }
      payment_orders: {
        Row: {
          amount: number
          booking_id: string
          created_at: string
          currency: string
          failure_reason: string | null
          id: string
          provider: string
          provider_order_id: string
          provider_payment_id: string | null
          raw_event: Json | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          booking_id: string
          created_at?: string
          currency?: string
          failure_reason?: string | null
          id?: string
          provider?: string
          provider_order_id: string
          provider_payment_id?: string | null
          raw_event?: Json | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          booking_id?: string
          created_at?: string
          currency?: string
          failure_reason?: string | null
          id?: string
          provider?: string
          provider_order_id?: string
          provider_payment_id?: string | null
          raw_event?: Json | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_orders_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      pending_alert_log: {
        Row: {
          booking_id: string
          error: string | null
          id: string
          sent_at: string
          stage: string
          success: boolean
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          error?: string | null
          id?: string
          sent_at?: string
          stage: string
          success?: boolean
        }
        Update: {
          booking_id?: string
          error?: string | null
          id?: string
          sent_at?: string
          stage?: string
          success?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "pending_alert_log_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      pricing_rules: {
        Row: {
          base_distance_km: number
          created_at: string
          id: string
          is_active: boolean | null
          maxi_cab_rate: number
          night_surcharge_percent: number | null
          route_name: string
          sedan_rate: number
          suv_rate: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_distance_km: number
          created_at?: string
          id?: string
          is_active?: boolean | null
          maxi_cab_rate?: number
          night_surcharge_percent?: number | null
          route_name: string
          sedan_rate?: number
          suv_rate?: number
          updated_at?: string
        }
        Update: {
          base_distance_km?: number
          created_at?: string
          id?: string
          is_active?: boolean | null
          maxi_cab_rate?: number
          night_surcharge_percent?: number | null
          route_name?: string
          sedan_rate?: number
          suv_rate?: number
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string
          id: string
          phone: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name: string
          id?: string
          phone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
          phone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      rate_card_download_counter: {
        Row: {
          id: boolean
          total: number
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          total?: number
        }
        Update: {
          id?: boolean
          total?: number
        }
        Relationships: []
      }
      rate_card_downloads: {
        Row: {
          button: string
          created_at: string
          download_number: number
          email_error: string | null
          email_status: string
          id: string
          metadata: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          button: string
          created_at?: string
          download_number: number
          email_error?: string | null
          email_status: string
          id: string
          metadata?: NonNullable<Json>
        }
        Update: {
          button?: string
          created_at?: string
          download_number?: number
          email_error?: string | null
          email_status?: string
          id?: string
          metadata?: NonNullable<Json>
        }
        Relationships: []
      }
      redirects: {
        Row: {
          created_at: string | null
          from_path: string
          hit_count: number | null
          id: string
          is_active: boolean | null
          last_hit_at: string | null
          status_code: number | null
          to_path: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          from_path: string
          hit_count?: number | null
          id?: string
          is_active?: boolean | null
          last_hit_at?: string | null
          status_code?: number | null
          to_path: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          from_path?: string
          hit_count?: number | null
          id?: string
          is_active?: boolean | null
          last_hit_at?: string | null
          status_code?: number | null
          to_path?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      report_schedules: {
        Row: {
          created_at: string
          day_of_month: number | null
          day_of_week: number | null
          frequency: string
          id: string
          is_active: boolean
          last_sent_at: string | null
          name: string
          recipient_emails: string[]
          time_of_day: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_of_month?: number | null
          day_of_week?: number | null
          frequency: string
          id?: string
          is_active?: boolean
          last_sent_at?: string | null
          name: string
          recipient_emails: string[]
          time_of_day?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          day_of_month?: number | null
          day_of_week?: number | null
          frequency?: string
          id?: string
          is_active?: boolean
          last_sent_at?: string | null
          name?: string
          recipient_emails?: string[]
          time_of_day?: string
          updated_at?: string
        }
        Relationships: []
      }
      seasonal_pricing: {
        Row: {
          created_at: string
          end_date: string
          id: string
          is_active: boolean | null
          multiplier: number
          name: string
          start_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_date: string
          id?: string
          is_active?: boolean | null
          multiplier?: number
          name: string
          start_date: string
        }
        Update: {
          created_at?: string
          end_date?: string
          id?: string
          is_active?: boolean | null
          multiplier?: number
          name?: string
          start_date?: string
        }
        Relationships: []
      }
      seo_canonical_mismatches: {
        Row: {
          actual_canonical: string | null
          created_at: string
          expected_canonical: string | null
          id: string
          initial_canonical: string | null
          occurred_at: string
          url: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          actual_canonical?: string | null
          created_at?: string
          expected_canonical?: string | null
          id?: string
          initial_canonical?: string | null
          occurred_at?: string
          url: string
          user_agent?: string | null
        }
        Update: {
          actual_canonical?: string | null
          created_at?: string
          expected_canonical?: string | null
          id?: string
          initial_canonical?: string | null
          occurred_at?: string
          url?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      seo_fixes: {
        Row: {
          added_keywords: string[] | null
          applied_at: string
          applied_by: string | null
          created_at: string
          fix_type: string
          fixed_description: string | null
          fixed_title: string | null
          id: string
          is_active: boolean | null
          original_description: string | null
          original_title: string | null
          page_key: string | null
          page_path: string
          page_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          added_keywords?: string[] | null
          applied_at?: string
          applied_by?: string | null
          created_at?: string
          fix_type: string
          fixed_description?: string | null
          fixed_title?: string | null
          id?: string
          is_active?: boolean | null
          original_description?: string | null
          original_title?: string | null
          page_key?: string | null
          page_path: string
          page_type: string
          updated_at?: string
        }
        Update: {
          added_keywords?: string[] | null
          applied_at?: string
          applied_by?: string | null
          created_at?: string
          fix_type?: string
          fixed_description?: string | null
          fixed_title?: string | null
          id?: string
          is_active?: boolean | null
          original_description?: string | null
          original_title?: string | null
          page_key?: string | null
          page_path?: string
          page_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      seo_health_logs: {
        Row: {
          checks: NonNullable<Json>
          created_at: string
          failed_count: number
          gsc_summary: Json | null
          id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          checks?: NonNullable<Json>
          created_at?: string
          failed_count?: number
          gsc_summary?: Json | null
          id?: string
          status: string
        }
        Update: {
          checks?: NonNullable<Json>
          created_at?: string
          failed_count?: number
          gsc_summary?: Json | null
          id?: string
          status?: string
        }
        Relationships: []
      }
      seo_keyword_tracker: {
        Row: {
          checked_at: string
          created_at: string
          current_position: number | null
          difficulty: string | null
          id: string
          keyword: string
          notes: string | null
          previous_position: number | null
          search_volume: number | null
          target_url: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          checked_at?: string
          created_at?: string
          current_position?: number | null
          difficulty?: string | null
          id?: string
          keyword: string
          notes?: string | null
          previous_position?: number | null
          search_volume?: number | null
          target_url: string
          updated_at?: string
        }
        Update: {
          checked_at?: string
          created_at?: string
          current_position?: number | null
          difficulty?: string | null
          id?: string
          keyword?: string
          notes?: string | null
          previous_position?: number | null
          search_volume?: number | null
          target_url?: string
          updated_at?: string
        }
        Relationships: []
      }
      seo_tool_logs: {
        Row: {
          action: string
          created_at: string
          error_message: string | null
          id: string
          response_data: Json | null
          status: string
          tool_name: string
          urls_count: number | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          error_message?: string | null
          id?: string
          response_data?: Json | null
          status?: string
          tool_name: string
          urls_count?: number | null
        }
        Update: {
          action?: string
          created_at?: string
          error_message?: string | null
          id?: string
          response_data?: Json | null
          status?: string
          tool_name?: string
          urls_count?: number | null
        }
        Relationships: []
      }
      sitemap_resubmission_log: {
        Row: {
          bing_ping_status: number | null
          created_at: string
          duplicate_canonical_count: number
          google_ping_status: number | null
          gsc_api_status: string | null
          id: string
          inspected_urls: NonNullable<Json>
          notes: string | null
          sitemap_url: string
          submitted_at: string
        }
        ComputedFields: never
        Insert: {
          bing_ping_status?: number | null
          created_at?: string
          duplicate_canonical_count?: number
          google_ping_status?: number | null
          gsc_api_status?: string | null
          id?: string
          inspected_urls?: NonNullable<Json>
          notes?: string | null
          sitemap_url: string
          submitted_at?: string
        }
        Update: {
          bing_ping_status?: number | null
          created_at?: string
          duplicate_canonical_count?: number
          google_ping_status?: number | null
          gsc_api_status?: string | null
          id?: string
          inspected_urls?: NonNullable<Json>
          notes?: string | null
          sitemap_url?: string
          submitted_at?: string
        }
        Relationships: []
      }
      surcharges: {
        Row: {
          amount: number
          charge_type: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean | null
          name: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          charge_type: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          name: string
        }
        Update: {
          amount?: number
          charge_type?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
        }
        Relationships: []
      }
      tn_location_content: {
        Row: {
          cab_fare_estimate: string | null
          content_type: string
          created_at: string | null
          description: string | null
          distance_km: number | null
          id: string
          is_featured: boolean | null
          location_id: string | null
          name: string
          sort_order: number | null
          source_url: string | null
          word_count: number | null
        }
        ComputedFields: never
        Insert: {
          cab_fare_estimate?: string | null
          content_type: string
          created_at?: string | null
          description?: string | null
          distance_km?: number | null
          id?: string
          is_featured?: boolean | null
          location_id?: string | null
          name: string
          sort_order?: number | null
          source_url?: string | null
          word_count?: number | null
        }
        Update: {
          cab_fare_estimate?: string | null
          content_type?: string
          created_at?: string | null
          description?: string | null
          distance_km?: number | null
          id?: string
          is_featured?: boolean | null
          location_id?: string | null
          name?: string
          sort_order?: number | null
          source_url?: string | null
          word_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "tn_location_content_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "tn_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      tn_location_faqs: {
        Row: {
          answer: string
          created_at: string | null
          id: string
          location_id: string | null
          question: string
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          answer: string
          created_at?: string | null
          id?: string
          location_id?: string | null
          question: string
          sort_order?: number | null
        }
        Update: {
          answer?: string
          created_at?: string | null
          id?: string
          location_id?: string | null
          question?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "tn_location_faqs_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "tn_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      tn_locations: {
        Row: {
          assembly_constituency: string | null
          city_town: string | null
          content_status: string | null
          content_word_count: number | null
          created_at: string | null
          district: string
          hero_description: string | null
          id: string
          industrial_zone: string | null
          is_active: boolean | null
          latitude: number | null
          location_type: string | null
          longitude: number | null
          meta_description: string | null
          meta_title: string | null
          priority: number | null
          region: string | null
          slug: string
          state: string
          taluk: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          assembly_constituency?: string | null
          city_town?: string | null
          content_status?: string | null
          content_word_count?: number | null
          created_at?: string | null
          district: string
          hero_description?: string | null
          id?: string
          industrial_zone?: string | null
          is_active?: boolean | null
          latitude?: number | null
          location_type?: string | null
          longitude?: number | null
          meta_description?: string | null
          meta_title?: string | null
          priority?: number | null
          region?: string | null
          slug: string
          state?: string
          taluk?: string | null
          updated_at?: string | null
        }
        Update: {
          assembly_constituency?: string | null
          city_town?: string | null
          content_status?: string | null
          content_word_count?: number | null
          created_at?: string | null
          district?: string
          hero_description?: string | null
          id?: string
          industrial_zone?: string | null
          is_active?: boolean | null
          latitude?: number | null
          location_type?: string | null
          longitude?: number | null
          meta_description?: string | null
          meta_title?: string | null
          priority?: number | null
          region?: string | null
          slug?: string
          state?: string
          taluk?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      url_audit: {
        Row: {
          canonical_url: string | null
          classification: string | null
          created_at: string | null
          has_canonical_conflict: boolean | null
          id: string
          last_audited: string | null
          notes: string | null
          redirect_target: string | null
          url: string
          word_count: number | null
        }
        ComputedFields: never
        Insert: {
          canonical_url?: string | null
          classification?: string | null
          created_at?: string | null
          has_canonical_conflict?: boolean | null
          id?: string
          last_audited?: string | null
          notes?: string | null
          redirect_target?: string | null
          url: string
          word_count?: number | null
        }
        Update: {
          canonical_url?: string | null
          classification?: string | null
          created_at?: string | null
          has_canonical_conflict?: boolean | null
          id?: string
          last_audited?: string | null
          notes?: string | null
          redirect_target?: string | null
          url?: string
          word_count?: number | null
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
      vehicle_category_meta: {
        Row: {
          bag_copy: string
          category_label: string
          id: string
          image_url: string | null
          is_premium: boolean
          model_examples: string
          seat_range: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bag_copy: string
          category_label: string
          id?: string
          image_url?: string | null
          is_premium?: boolean
          model_examples: string
          seat_range: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          bag_copy?: string
          category_label?: string
          id?: string
          image_url?: string | null
          is_premium?: boolean
          model_examples?: string
          seat_range?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      vehicles: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          name: string
          pax: number
          rate_per_km: number
          vehicle_type: Database["public"]["Enums"]["vehicle_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          name: string
          pax: number
          rate_per_km: number
          vehicle_type: Database["public"]["Enums"]["vehicle_type"]
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          name?: string
          pax?: number
          rate_per_km?: number
          vehicle_type?: Database["public"]["Enums"]["vehicle_type"]
        }
        Relationships: []
      }
      visitors: {
        Row: {
          id: string
          last_updated: string | null
          visit_count: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          last_updated?: string | null
          visit_count?: number
        }
        Update: {
          id?: string
          last_updated?: string | null
          visit_count?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      calculate_word_count: { Args: { str: string }; Returns: number }
      consume_booking_notification_token: {
        Args: { _booking_id: string; _token: string }
        Returns: boolean
      }
      create_public_booking: {
        Args: { payload: Json }
        Returns: {
          booking_reference: string
          id: string
          notification_token: string
        }[]
      }
      create_public_lead: {
        Args: { payload: Json }
        Returns: {
          duplicate: boolean
          id: string
          lead_reference: string
          notification_token: string
        }[]
      }
      generate_booking_reference: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_daily_visitor_count: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      get_visitor_count: { Args: Record<PropertyKey, never>; Returns: number }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_daily_visitor_count: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      increment_visitor_count: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      record_rate_card_download: {
        Args: { p_button: string; p_id: string; p_metadata: Json }
        Returns: {
          button: string
          created_at: string
          download_number: number
          email_error: string | null
          email_status: string
          id: string
          metadata: NonNullable<Json>
        }[]
        SetofOptions: {
          from: "*"
          to: "rate_card_downloads"
          isOneToOne: false
          isSetofReturn: true
        }
      }
    }
    Enums: {
      activity_type:
        | "booking_created"
        | "booking_updated"
        | "booking_deleted"
        | "booking_status_changed"
        | "booking_cancelled"
        | "user_role_assigned"
        | "user_role_removed"
        | "vehicle_added"
        | "vehicle_updated"
        | "location_added"
        | "location_updated"
        | "login"
        | "logout"
      app_role: "admin" | "manager" | "operator"
      booking_status:
        | "pending"
        | "confirmed"
        | "cancelled"
        | "completed"
        | "assigned"
        | "driver_accepted"
        | "driver_reached"
        | "passenger_onboard"
        | "trip_started"
        | "refunded"
        | "no_show"
      service_type:
        | "outstation_oneway"
        | "airport_transfer"
        | "fullday"
        | "halfday"
        | "outstation_roundtrip"
      vehicle_type: "sedan" | "suv" | "maxi_cab" | "crysta"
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
      activity_type: [
        "booking_created",
        "booking_updated",
        "booking_deleted",
        "booking_status_changed",
        "booking_cancelled",
        "user_role_assigned",
        "user_role_removed",
        "vehicle_added",
        "vehicle_updated",
        "location_added",
        "location_updated",
        "login",
        "logout",
      ],
      app_role: ["admin", "manager", "operator"],
      booking_status: [
        "pending",
        "confirmed",
        "cancelled",
        "completed",
        "assigned",
        "driver_accepted",
        "driver_reached",
        "passenger_onboard",
        "trip_started",
        "refunded",
        "no_show",
      ],
      service_type: [
        "outstation_oneway",
        "airport_transfer",
        "fullday",
        "halfday",
        "outstation_roundtrip",
      ],
      vehicle_type: ["sedan", "suv", "maxi_cab", "crysta"],
    },
  },
} as const
