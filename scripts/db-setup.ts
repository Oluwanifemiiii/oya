/**
 * Run after every `db:migrate` (safe to re-run). Adds what drizzle-kit doesn't manage:
 * the append-only trigger on audit_log, and seed settings.
 */
import "dotenv/config";
import { Pool, neonConfig } from "@neondatabase/serverless";
import ws from "ws";

neonConfig.webSocketConstructor = ws;
const pool = new Pool({ connectionString: process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL });

const SQL = `
create or replace function audit_log_immutable() returns trigger language plpgsql as $$
begin raise exception 'audit_log is append-only'; end $$;
drop trigger if exists audit_log_no_update on audit_log;
create trigger audit_log_no_update before update or delete on audit_log
  for each row execute function audit_log_immutable();

-- Proposed defaults from the build plan. Amounts in kobo. PLACEHOLDERS until the client confirms.
insert into settings (key, value, description) values
  ('service_fee', '{"percent": 5, "fixed_kobo": 10000, "cap_kobo": 500000}', 'Buyer service fee: percent of item price plus fixed amount, capped. PLACEHOLDER.'),
  ('ship_by_working_days', '3', 'Working days a seller has to dispatch before auto-cancel and refund.'),
  ('inspection_window_hours', '48', 'Hours after delivery for the buyer to confirm or report a problem.'),
  ('payout_min_kobo', '100000', 'Minimum withdrawal amount. PLACEHOLDER.'),
  ('payout_fee_kobo', '0', 'Fee per withdrawal. PLACEHOLDER.'),
  ('business_selling_threshold', '5', 'Identical new-with-tags listings on a personal account before prompting a switch to Business.'),
  ('terms_version', '"draft-1"', 'Current Terms and Privacy version accepted at sign-up.')
on conflict (key) do nothing;
`;

pool.query(SQL)
  .then(() => console.log("db setup done"))
  .catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(() => pool.end());
