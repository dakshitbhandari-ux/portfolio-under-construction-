-- =============================================================================
-- CLASHFRAME — Seed Data (Achievements Catalog)
-- Populate sample profiles/competitions via authenticated demo signup or
-- service-role import script in staging environments only.
-- =============================================================================

insert into public.achievements (id, title, description, rarity, points_bonus) values
  ('first_blood', 'First Blood', 'Won your first head-to-head battle inside the Arena.', 'common', 100),
  ('crowd_favourite', 'Crowd Favourite', 'Collected 1,000+ community votes across submitted clips.', 'rare', 250),
  ('comeback_king', 'Comeback King', 'Claimed victory after trailing behind during the final stretch.', 'epic', 350),
  ('unstoppable', 'Unstoppable', 'Recorded a 3-battle winning streak in featured clashes.', 'epic', 400),
  ('community_legend', 'Community Legend', 'Top 3 contributor in seasonal CLASHFRAME rankings.', 'legendary', 600),
  ('grand_champion', 'Grand Champion', 'Crowned tournament champion and engraved in the Trophy Room.', 'legendary', 1000)
on conflict (id) do nothing;
