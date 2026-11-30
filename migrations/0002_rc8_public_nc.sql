-- MorningStar public non-commercial RC8 artifact registration.
-- Separate product record; does not replace or overwrite the v3.0.0 commercial product.
INSERT OR IGNORE INTO products
  (id,title,version,description,original_sha256,file_name,file_size,status,commercial_enabled,created_at)
VALUES
  ('morningstar-skill-v3-1-2-rc8-public-nc',
   'MorningStar Skill Public Non-Commercial Release Candidate',
   '3.1.2-rc.8',
   'Public non-commercial installable release candidate. RC8 is not Stable. Internal LICENSE, NOTICE and the separate AC-01 license notice govern their respective materials.',
   '855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303',
   'MorningStar-Skill-v3.1.2-rc.8-Public-NC-Installable.zip',
   41645,
   'available',
   0,
   '2026-11-30T00:00:00.000Z');
