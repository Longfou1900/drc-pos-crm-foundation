CREATE EXTENSION IF NOT EXISTS pg_trgm;
-- Run after the first Prisma migration (psql or a custom migration).
ALTER TABLE access_requests ADD CONSTRAINT chk_no_self_decision CHECK (decided_by IS NULL OR decided_by <> requester_id);
ALTER TABLE product_variants ADD CONSTRAINT chk_price_nonneg CHECK (price >= 0);
ALTER TABLE stock_levels ADD CONSTRAINT chk_reserved CHECK (reserved >= 0 AND reserved <= on_hand);
ALTER TABLE stock_movements ADD CONSTRAINT chk_qty_nonzero CHECK (qty <> 0);

CREATE OR REPLACE FUNCTION forbid_update_delete() RETURNS trigger AS $$
BEGIN RAISE EXCEPTION '% is append-only', TG_TABLE_NAME; END; $$ LANGUAGE plpgsql;

CREATE TRIGGER audit_logs_append_only BEFORE UPDATE OR DELETE ON audit_logs
  FOR EACH ROW EXECUTE FUNCTION forbid_update_delete();
CREATE TRIGGER stock_movements_append_only BEFORE UPDATE OR DELETE ON stock_movements
  FOR EACH ROW EXECUTE FUNCTION forbid_update_delete();

CREATE INDEX idx_products_name_trgm ON products USING gin (name_en gin_trgm_ops);
CREATE INDEX idx_products_name_km_trgm ON products USING gin (name_km gin_trgm_ops);
