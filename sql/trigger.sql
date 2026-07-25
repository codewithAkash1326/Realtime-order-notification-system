CREATE OR REPLACE FUNCTION notify_order_change()
RETURNS TRIGGER AS $$
DECLARE
    payload JSON;
BEGIN

    IF TG_OP = 'DELETE' THEN

        payload = json_build_object(
            'operation', TG_OP,
            'data', row_to_json(OLD)
        );

    ELSE

        payload = json_build_object(
            'operation', TG_OP,
            'data', row_to_json(NEW)
        );

    END IF;

    PERFORM pg_notify(
        'order_changes',
        payload::text
    );

    IF TG_OP = 'DELETE' THEN
        RETURN OLD;
    END IF;

    RETURN NEW;

END;
$$ LANGUAGE plpgsql;


DROP TRIGGER IF EXISTS order_trigger ON orders;

CREATE TRIGGER order_trigger

AFTER INSERT OR UPDATE OR DELETE

ON orders

FOR EACH ROW

EXECUTE FUNCTION notify_order_change();