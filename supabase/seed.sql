-- DivyaPath Seed Data
-- Sample data for development

-- Insert religions
INSERT INTO religions (id, name, slug, description, icon_url, color, book_count) VALUES
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Hinduism', 'hinduism', 'One of the oldest religions, originating in the Indian subcontinent. Rich in philosophy, mythology, and spiritual practices.', NULL, '#FF9933', 2),
  ('b2c3d4e5-f6a7-8901-bcde-f12345678901', 'Buddhism', 'buddhism', 'Founded by Siddhartha Gautama (the Buddha), focusing on the path to enlightenment through meditation and ethical living.', NULL, '#FFD700', 1),
  ('c3d4e5f6-a7b8-9012-cdef-123456789012', 'Christianity', 'christianity', 'Based on the teachings of Jesus Christ, emphasizing love, redemption, and salvation through faith.', NULL, '#4169E1', 1),
  ('d4e5f6a7-b8c9-0123-defa-234567890123', 'Islam', 'islam', 'Founded by Prophet Muhammad, Islam emphasizes submission to God (Allah) and following the Five Pillars.', NULL, '#006400', 1),
  ('e5f6a7b8-c9d0-1234-efab-345678901234', 'Sikhism', 'sikhism', 'Founded by Guru Nanak, Sikhism emphasizes equality, service to others, and devotion to one God.', NULL, '#FF8C00', 1);

-- Insert books
INSERT INTO books (id, religion_id, title, slug, description, author, language, chapter_count, verse_count, is_featured) VALUES
  ('11111111-1111-1111-1111-111111111111', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Bhagavad Gita', 'bhagavad-gita', 'The Song of God - a 700-verse Hindu scripture that is part of the Mahabharata. A dialogue between Prince Arjuna and Lord Krishna.', 'Vyasa', 'Sanskrit', 18, 700, true),
  ('22222222-2222-2222-2222-222222222222', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Upanishads', 'upanishads', 'Ancient Sanskrit texts of spiritual teaching and philosophical ideas. The foundation of Hindu thought.', NULL, 'Sanskrit', 10, 200, false),
  ('33333333-3333-3333-3333-333333333333', 'b2c3d4e5-f6a7-8901-bcde-f12345678901', 'Dhammapada', 'dhammapada', 'A collection of sayings of the Buddha in verse form. One of the most widely read Buddhist scriptures.', 'Buddha', 'Pali', 26, 423, true),
  ('44444444-4444-4444-4444-444444444444', 'c3d4e5f6-a7b8-9012-cdef-123456789012', 'Book of Psalms', 'book-of-psalms', 'A book of the Hebrew Bible and Christian Old Testament. Contains hymns, prayers, and poems of praise.', 'David and others', 'Hebrew', 5, 150, true),
  ('55555555-5555-5555-5555-555555555555', 'd4e5f6a7-b8c9-0123-defa-234567890123', 'Quran - Al-Fatiha', 'quran-al-fatiha', 'The Opening - the first chapter of the Quran. Recited in every unit of Muslim prayer.', NULL, 'Arabic', 1, 7, true),
  ('66666666-6666-6666-6666-666666666666', 'e5f6a7b8-c9d0-1234-efab-345678901234', 'Japji Sahib', 'japji-sahib', 'The first composition in the Sikh scripture Guru Granth Sahib, written by Guru Nanak.', 'Guru Nanak', 'Punjabi', 4, 38, true);

-- Insert chapters for Bhagavad Gita
INSERT INTO chapters (id, book_id, number, title, slug, verse_count) VALUES
  ('aaaa1111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 1, 'Arjuna Visada Yoga - The Yoga of Arjuna''s Dejection', 'arjuna-visada-yoga', 47),
  ('aaaa2222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 2, 'Sankhya Yoga - The Yoga of Knowledge', 'sankhya-yoga', 72),
  ('aaaa3333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', 3, 'Karma Yoga - The Yoga of Action', 'karma-yoga', 43),
  ('aaaa4444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', 4, 'Jnana Karma Sanyasa Yoga - The Yoga of Renunciation of Action through Knowledge', 'jnana-karma-sanyasa-yoga', 42),
  ('aaaa5555-5555-5555-5555-555555555555', '11111111-1111-1111-1111-111111111111', 5, 'Karma Sanyasa Yoga - The Yoga of Renunciation', 'karma-sanyasa-yoga', 29);

-- Insert chapters for Dhammapada
INSERT INTO chapters (id, book_id, number, title, slug, verse_count) VALUES
  ('bbbb1111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 1, 'Yamakavagga - Pairs', 'yamakavagga', 20),
  ('bbbb2222-2222-2222-2222-222222222222', '33333333-3333-3333-3333-333333333333', 2, 'Appamadavagga - Heedfulness', 'appamadavagga', 12),
  ('bbbb3333-3333-3333-3333-333333333333', '33333333-3333-3333-3333-333333333333', 3, 'Cittavagga - The Mind', 'cittavagga', 11);

-- Insert chapters for Book of Psalms
INSERT INTO chapters (id, book_id, number, title, slug, verse_count) VALUES
  ('cccc1111-1111-1111-1111-111111111111', '44444444-4444-4444-4444-444444444444', 1, 'Psalm 1 - The Way of the Righteous', 'psalm-1', 6),
  ('cccc2222-2222-2222-2222-222222222222', '44444444-4444-4444-4444-444444444444', 2, 'Psalm 23 - The Lord is My Shepherd', 'psalm-23', 6),
  ('cccc3333-3333-3333-3333-333333333333', '44444444-4444-4444-4444-444444444444', 3, 'Psalm 91 - Shelter of the Most High', 'psalm-91', 16),
  ('cccc4444-4444-4444-4444-444444444444', '44444444-4444-4444-4444-444444444444', 4, 'Psalm 119 - The Word of God', 'psalm-119', 176),
  ('cccc5555-5555-5555-5555-555555555555', '44444444-4444-4444-4444-444444444444', 5, 'Psalm 150 - Praise the Lord', 'psalm-150', 6);

-- Insert chapters for Quran Al-Fatiha
INSERT INTO chapters (id, book_id, number, title, slug, verse_count) VALUES
  ('dddd1111-1111-1111-1111-111111111111', '55555555-5555-5555-5555-555555555555', 1, 'Al-Fatiha - The Opening', 'al-fatiha', 7);

-- Insert chapters for Japji Sahib
INSERT INTO chapters (id, book_id, number, title, slug, verse_count) VALUES
  ('eeee1111-1111-1111-1111-111111111111', '66666666-6666-6666-6666-666666666666', 1, 'Mool Mantar - The Root Mantra', 'mool-mantar', 1),
  ('eeee2222-2222-2222-2222-222222222222', '66666666-6666-6666-6666-666666666666', 2, 'Pauri 1-10 - Stanzas of Divine Order', 'pauri-1-10', 10),
  ('eeee3333-3333-3333-3333-333333333333', '66666666-6666-6666-6666-666666666666', 3, 'Pauri 11-20 - Stanzas of Spiritual Ascent', 'pauri-11-20', 10),
  ('eeee4444-4444-4444-4444-444444444444', '66666666-6666-6666-6666-666666666666', 4, 'Pauri 21-38 - Stanzas of Divine Grace', 'pauri-21-38', 18);

-- Insert verses for Bhagavad Gita Chapter 1
INSERT INTO verses (id, chapter_id, book_id, number, text, translation, transliteration) VALUES
  ('vvvv0001-0001-0001-0001-000000000001', 'aaaa1111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 1,
   'dharma-kshetre kuru-kshetre samaveta yuyutsavah mamakah pandavash chaiva kim akurvata sanjaya',
   'Dhritarashtra said: O Sanjaya, assembled in the holy field of Kurukshetra, desiring to fight, what did my sons and the sons of Pandu do?',
   'dharma-kshetre kuru-kshetre samavetaa yuyutsavah'),
  ('vvvv0001-0001-0001-0001-000000000002', 'aaaa1111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 2,
   'sanjaya uvacha drishtva tu pandavanikam vyudham duryodhanas tada acharyam upasangamya raja vachanam abravit',
   'Sanjaya said: Seeing the army of the Pandavas drawn up in battle formation, King Duryodhana approached his teacher Drona and spoke these words.',
   'sanjaya uvaacha drishtva tu paandavaaneekam vyoodham duryodhanastadaa'),
  ('vvvv0001-0001-0001-0001-000000000003', 'aaaa1111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 3,
   'pashyaitam pandu-putranam acharya mahatim chamum vyudham drupada-putrena tava shishyena dhimata',
   'Behold, O Teacher, this mighty army of the sons of Pandu, arrayed by the son of Drupada, your wise disciple.',
   'pashyaitaam paandu-putraanaam aachaarya mahateem chamoom'),
  ('vvvv0001-0001-0001-0001-000000000004', 'aaaa1111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 4,
   'atra shura maheshvasa bhimarjuna-sama yudhi yuyudhano viratas cha drupadas cha maharathah',
   'Here are heroes, mighty archers, equal in battle to Bhima and Arjuna - Yuyudhana, Virata, and Drupada, the great warrior.',
   'atra shooraa maheshvaasaa bheemaarjuna-samaa yudhi'),
  ('vvvv0001-0001-0001-0001-000000000005', 'aaaa1111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 5,
   'dhrishtaketus chekitanah kashirajas cha viryavan purujit kuntibhojas cha shaibyas cha narapungavah',
   'Dhrishtaketu, Chekitana, the valiant king of Kashi, Purujit, Kuntibhoja, and Shaibya - all great warriors.',
   'dhrishtaketush chekitaanah kaashiraajash cha veeryavaan'),
  ('vvvv0001-0001-0001-0001-000000000006', 'aaaa1111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 6,
   'yudhamanyus cha vikranta uttamaujas cha viryavan saubhadro draupadeyas cha sarva eva maharathah',
   'The courageous Yudhamanyu, the valiant Uttamaujas, the son of Subhadra, and the sons of Draupadi - all great chariot warriors.',
   'yudhaamanyush cha vikraanta uttamaujash cha veeryavaan'),
  ('vvvv0001-0001-0001-0001-000000000007', 'aaaa1111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 7,
   'asmakam tu vishishta ye tan nibodha dvijottama naayaka mama sainyasya samjnartham tan bravimi te',
   'But know also, O best of the twice-born, the distinguished warriors on our side. I name the leaders of my army for your information.',
   'asmaakam tu vishishtaa ye taan nibodha dvijottama');

-- Insert verses for Bhagavad Gita Chapter 2 (sample)
INSERT INTO verses (id, chapter_id, book_id, number, text, translation) VALUES
  ('vvvv0002-0001-0001-0001-000000000001', 'aaaa2222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 1,
   'sanjaya uvacha tam tatha kripayavishtam ashru-purnakulekshanam vishidantam idam vakyam uvacha madhusudanah',
   'Sanjaya said: To him who was thus overcome with pity and sorrow, and whose eyes were dimmed with tears, Madhusudana (Krishna) spoke these words.'),
  ('vvvv0002-0001-0001-0001-000000000002', 'aaaa2222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 47,
   'karmany evadhikaras te ma phaleshu kadachana ma karma-phala-hetur bhur ma te sango stv akarmani',
   'You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions. Never consider yourself to be the cause of the results, and never be attached to inaction.');

-- Insert verses for Dhammapada Chapter 1 (sample)
INSERT INTO verses (id, chapter_id, book_id, number, text, translation) VALUES
  ('vvvv0003-0001-0001-0001-000000000001', 'bbbb1111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 1,
   'Manopubbangama dhamma manosettha manomaya manasa ce padutthena bhasati va karoti va tato nam dukkhamanveti cakkam va vahato padam',
   'All that we are is the result of what we have thought: it is founded on our thoughts, it is made up of our thoughts. If a man speaks or acts with an evil thought, pain follows him, as the wheel follows the foot of the ox that draws the carriage.'),
  ('vvvv0003-0001-0001-0001-000000000002', 'bbbb1111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 2,
   'Manopubbangama dhamma manosettha manomaya manasa ce pasannena bhasati va karoti va tato nam sukhamanveti chaya va anapayini',
   'All that we are is the result of what we have thought: it is founded on our thoughts, it is made up of our thoughts. If a man speaks or acts with a pure thought, happiness follows him, like a shadow that never leaves him.'),
  ('vvvv0003-0001-0001-0001-000000000003', 'bbbb1111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 3,
   'Akkocchi mam avadhi mam ajini mam ahasi me ye ca tam upanayhanti veram tesam na sammati',
   'He abused me, he beat me, he defeated me, he robbed me - in those who harbor such thoughts hatred will never cease.');

-- Insert verses for Psalms (sample)
INSERT INTO verses (id, chapter_id, book_id, number, text, translation) VALUES
  ('vvvv0004-0001-0001-0001-000000000001', 'cccc2222-2222-2222-2222-222222222222', '44444444-4444-4444-4444-444444444444', 1,
   'The Lord is my shepherd; I shall not want.',
   'The Lord is my shepherd, I lack nothing.'),
  ('vvvv0004-0001-0001-0001-000000000002', 'cccc2222-2222-2222-2222-222222222222', '44444444-4444-4444-4444-444444444444', 2,
   'He maketh me to lie down in green pastures: he leadeth me beside the still waters.',
   'He makes me lie down in green pastures, he leads me beside quiet waters.'),
  ('vvvv0004-0001-0001-0001-000000000003', 'cccc2222-2222-2222-2222-222222222222', '44444444-4444-4444-4444-444444444444', 3,
   'He restoreth my soul: he leadeth me in the paths of righteousness for his name''s sake.',
   'He refreshes my soul. He guides me along the right paths for his name''s sake.');

-- Insert verses for Quran Al-Fatiha
INSERT INTO verses (id, chapter_id, book_id, number, text, translation) VALUES
  ('vvvv0005-0001-0001-0001-000000000001', 'dddd1111-1111-1111-1111-111111111111', '55555555-5555-5555-5555-555555555555', 1,
   'Bismillahir Rahmanir Rahim',
   'In the name of God, the Most Gracious, the Most Merciful.'),
  ('vvvv0005-0001-0001-0001-000000000002', 'dddd1111-1111-1111-1111-111111111111', '55555555-5555-5555-5555-555555555555', 2,
   'Alhamdu lillahi Rabbil aalameen',
   'All praise is due to God, Lord of all the worlds.'),
  ('vvvv0005-0001-0001-0001-000000000003', 'dddd1111-1111-1111-1111-111111111111', '55555555-5555-5555-5555-555555555555', 3,
   'Ar-Rahmanir-Rahim',
   'The Most Gracious, the Most Merciful.');

-- Insert verses for Japji Sahib (sample)
INSERT INTO verses (id, chapter_id, book_id, number, text, translation) VALUES
  ('vvvv0006-0001-0001-0001-000000000001', 'eeee1111-1111-1111-1111-111111111111', '66666666-6666-6666-6666-666666666666', 1,
   'Ik Onkar Satnam Karta Purakh Nirbhau Nirvair Akal Murat Ajuni Saibhang Gur Prasad',
   'There is One God, His name is Truth, He is the Creator, He is without fear, He is without hate, He is timeless and without form, He is beyond birth and death, He is self-illuminated, He is realized by the kindness of the True Guru.');

-- Insert daily quotes
INSERT INTO daily_quotes (id, verse_id, religion_id, date, is_active) VALUES
  ('dddddddd-0001-0001-0001-000000000001', 'vvvv0002-0001-0001-0001-000000000002', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', CURRENT_DATE, true),
  ('dddddddd-0002-0001-0001-000000000001', 'vvvv0003-0001-0001-0001-000000000001', 'b2c3d4e5-f6a7-8901-bcde-f12345678901', CURRENT_DATE - INTERVAL '1 day', true),
  ('dddddddd-0003-0001-0001-000000000001', 'vvvv0004-0001-0001-0001-000000000001', 'c3d4e5f6-a7b8-9012-cdef-123456789012', CURRENT_DATE - INTERVAL '2 days', true);
