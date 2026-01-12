-- Create rate_limits table for persistent rate limiting
CREATE TABLE public.rate_limits (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    ip_address text NOT NULL,
    endpoint text NOT NULL,
    request_count integer NOT NULL DEFAULT 1,
    window_start timestamp with time zone NOT NULL DEFAULT now(),
    created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Create index for efficient lookups
CREATE INDEX idx_rate_limits_ip_endpoint_window ON public.rate_limits (ip_address, endpoint, window_start);

-- Enable RLS
ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;

-- Create policy to allow edge functions (service role) to manage rate limits
-- No user-facing policies needed as this is internal only
CREATE POLICY "Service role can manage rate limits"
ON public.rate_limits
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- Create function to check and update rate limit atomically
CREATE OR REPLACE FUNCTION public.check_rate_limit(
    p_ip_address text,
    p_endpoint text,
    p_max_requests integer DEFAULT 10,
    p_window_seconds integer DEFAULT 60
)
RETURNS TABLE(is_limited boolean, current_count integer, reset_time timestamp with time zone)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_window_start timestamp with time zone;
    v_current_count integer;
    v_reset_time timestamp with time zone;
BEGIN
    v_window_start := now() - (p_window_seconds || ' seconds')::interval;
    
    -- Try to find existing record in current window
    SELECT r.request_count, r.window_start + (p_window_seconds || ' seconds')::interval
    INTO v_current_count, v_reset_time
    FROM public.rate_limits r
    WHERE r.ip_address = p_ip_address 
      AND r.endpoint = p_endpoint
      AND r.window_start > v_window_start
    ORDER BY r.window_start DESC
    LIMIT 1;
    
    IF v_current_count IS NULL THEN
        -- No recent record, create new one
        INSERT INTO public.rate_limits (ip_address, endpoint, request_count, window_start)
        VALUES (p_ip_address, p_endpoint, 1, now());
        
        RETURN QUERY SELECT false, 1, now() + (p_window_seconds || ' seconds')::interval;
    ELSIF v_current_count >= p_max_requests THEN
        -- Rate limited
        RETURN QUERY SELECT true, v_current_count, v_reset_time;
    ELSE
        -- Increment counter
        UPDATE public.rate_limits
        SET request_count = request_count + 1
        WHERE ip_address = p_ip_address 
          AND endpoint = p_endpoint
          AND window_start > v_window_start;
          
        RETURN QUERY SELECT false, v_current_count + 1, v_reset_time;
    END IF;
END;
$$;

-- Create cleanup function to remove old rate limit records
CREATE OR REPLACE FUNCTION public.cleanup_old_rate_limits()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    DELETE FROM public.rate_limits
    WHERE window_start < now() - interval '1 hour';
END;
$$;