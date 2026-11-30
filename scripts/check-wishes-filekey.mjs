#!/usr/bin/env node
/**
 * Wrapper for check-wishes.mjs that reads the Supabase publishable key from a
 * file instead of the command line / env.
 *
 * Why: the cron body used to pass GSL_SUPABASE_KEY inline
 * (`GSL_SUPABASE_KEY="sb_publishable_..." node check-wishes.mjs`), but the
 * exec layer mangles secrets passed via argv/env, so Supabase answered 401
 * on every run. Reading the key from a file inside node avoids that path.
 * The key is a publishable key (public by design); the file is still 0600.
 */
import { readFileSync } from 'fs';

const KEY_FILE =
  process.env.GSL_KEY_FILE ||
  `${process.env.HOME}/workspace/goals/goal/hidden_files/gsl_publishable_key`;

process.env.GSL_SUPABASE_URL =
  process.env.GSL_SUPABASE_URL || 'https://rscdasmshhoitjmtisnq.supabase.co';
process.env.GSL_SUPABASE_KEY = readFileSync(KEY_FILE, 'utf8').trim();

await import('./check-wishes.mjs');
