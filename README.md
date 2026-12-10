# JBHAS — starter

Yon baz pwojè pou rezo sosyal JBHAS, ak yon koòdone nwa ki enspire pa aplikasyon videyo kout.

## Kòmanse sou òdinatè
1. Enstale Node.js (LTS).
2. Louvri terminal nan dosye pwojè a.
3. Kouri `npm install`
4. Kopye `.env.example` pou kreye `.env` epi mete URL + anon key pwojè Supabase ou.
5. Kouri `npm run dev`

## Pibliye sou GitHub
Kreye yon repository sou GitHub, mete fichye pwojè sa yo ladan l, epi konekte repository a ak Vercel oswa Netlify pou deplwaye.

## Sa ki nan starter sa a
- Koòdone JBHAS responsive pou mobil ak òdinatè.
- Feed videyo demonstrasyon, like, meni kado, kreye pòs demo.
- Paj Bous JB ak metòd MonCash/NatCash ou te bay yo; Visa make kòm poko disponib.
- Espas Admin demonstrasyon ki pare pou konekte ak done Supabase.
- `supabase/schema.sql`: estrikti bazdone pou pwofil, pòs, bous, tranzaksyon, kado, etwal, rechaj, retrè ak piblisite.

## Règ revni ki dwe konfime
- Kado LIVE: 30% pou kreyatè a, 70% pou JBHAS.
- Etwal videyo: pri ou bay la se 1 etwal = 75 HTG; pataj 50% kreyatè / 50% JBHAS.
- Konvèsyon HTG pou JB, frè retrè, limit minimòm, ak kondisyon monetizasyon poko defini. Pa sipoze okenn to chanj lajan.

## Sa ki poko fonksyone nan starter la
Sa a se yon premye vèsyon koòdone, se pa yon sèvis pare pou resevwa lajan oswa pou lanse piblikman. Live reyèl, upload videyo, chat, rechèch, notifikasyon, piblisite peye, peman otomatik, konvèsyon JB/HTG, ak retrè bezwen backend/entegrasyon apa.
Bouton ki make demo pa fè tranzaksyon reyèl.

## Sekirite obligatwa anvan lansman
- Kreye kont admin lan nan Supabase Auth epi bay wòl `admin` sèlman sou bò sèvè.
- Pa janm mete service-role key oswa modpas admin nan frontend/GitHub.
- Mete RLS ak fonksyon Edge pou tout tranzaksyon. Pa kite navigatè itilizatè a modifye balans oswa apwouve peman.
- Verifye prèv MonCash/NatCash manyèlman oswa atravè API ofisyèl anvan kredite JB.
- Fè kondisyon itilizasyon, règleman konfidansyalite, pwoteksyon kont fwod, ak règleman pou minè anvan piblikasyon.
