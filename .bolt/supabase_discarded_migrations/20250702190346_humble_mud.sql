/*
  # Update Aura venue slots safely

  1. Changes
    - Update existing Aura slots to new timings
    - Add any missing slots for Aura venue
    - Handle foreign key constraints properly by updating instead of deleting

  2. New Aura Slot Timings
    - 9:30am – 12:30pm (09:30:00 - 12:30:00)
    - 1:00pm – 4:00pm (13:00:00 - 16:00:00)
    - 4:30pm – 7:30pm (16:30:00 - 19:30:00)
    - 8:00pm – 11:00pm (20:00:00 - 23:00:00)
    - 11:30pm – 1:00am (23:30:00 - 01:00:00)
*/

DO $$
DECLARE
    aura_venue_id uuid;
    existing_slots_count integer;
    slot_record record;
    new_slots time[][] := ARRAY[
        ARRAY['09:30:00'::time, '12:30:00'::time],
        ARRAY['13:00:00'::time, '16:00:00'::time],
        ARRAY['16:30:00'::time, '19:30:00'::time],
        ARRAY['20:00:00'::time, '23:00:00'::time],
        ARRAY['23:30:00'::time, '01:00:00'::time]
    ];
    i integer := 1;
BEGIN
    -- Get Aura venue ID
    SELECT id INTO aura_venue_id FROM venues WHERE name = 'Aura';
    
    IF aura_venue_id IS NOT NULL THEN
        -- Count existing slots for Aura
        SELECT COUNT(*) INTO existing_slots_count 
        FROM slots 
        WHERE venue_id = aura_venue_id;
        
        -- If we have existing slots, update them
        IF existing_slots_count > 0 THEN
            -- Update existing slots one by one
            FOR slot_record IN 
                SELECT id FROM slots 
                WHERE venue_id = aura_venue_id 
                ORDER BY start_time 
                LIMIT 5
            LOOP
                IF i <= array_length(new_slots, 1) THEN
                    UPDATE slots 
                    SET start_time = new_slots[i][1], 
                        end_time = new_slots[i][2]
                    WHERE id = slot_record.id;
                    i := i + 1;
                END IF;
            END LOOP;
            
            -- If we have more new slots than existing ones, insert the remaining
            WHILE i <= array_length(new_slots, 1) LOOP
                INSERT INTO slots (venue_id, start_time, end_time) 
                VALUES (aura_venue_id, new_slots[i][1], new_slots[i][2]);
                i := i + 1;
            END LOOP;
            
            -- If we have more existing slots than new ones, delete the extra ones
            -- (Only delete slots that don't have bookings)
            DELETE FROM slots 
            WHERE venue_id = aura_venue_id 
            AND id NOT IN (
                SELECT DISTINCT s.id 
                FROM slots s
                WHERE s.venue_id = aura_venue_id
                ORDER BY s.start_time
                LIMIT 5
            )
            AND id NOT IN (
                SELECT DISTINCT slot_id 
                FROM bookings 
                WHERE slot_id IS NOT NULL
            );
            
        ELSE
            -- No existing slots, insert all new ones
            FOR i IN 1..array_length(new_slots, 1) LOOP
                INSERT INTO slots (venue_id, start_time, end_time) 
                VALUES (aura_venue_id, new_slots[i][1], new_slots[i][2]);
            END LOOP;
        END IF;
    END IF;
END $$;