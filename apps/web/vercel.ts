import type { VercelConfig } from '@vercel/config/v1';

export const config: VercelConfig = {
  framework: 'nextjs',
  installCommand: 'pnpm install --frozen-lockfile',
  // Portland, next to the Supabase project in us-west-2 (Hobby: 1 region). With gru1 every query crossed
  // Brazil–Oregon (~180 ms), several per page; now a click pays that distance once, not once per query.
  regions: ['pdx1'],
  crons: [
    // 06h00 BRT; Hobby = 1×/day, ±59 min. Without CRON_SECRET the handler answers 401.
    { path: '/api/cron/diario', schedule: '0 9 * * *' },
  ],
};
