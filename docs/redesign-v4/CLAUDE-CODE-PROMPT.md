# Claude Code'a yapıştırılacak başlangıç komutu

Claude Code'u `hizir-software` klasöründe aç ve aşağıdakini yapıştır:

---

HIZIR Software sitesini baştan yeniliyoruz (v4). Hazırlık claude.ai'de yapıldı; her şey `docs/redesign-v4/` içinde.

1. Önce şunları oku, başka dosya tarama: `docs/redesign-v4/PLAN.md`, `docs/redesign-v4/DESIGN.md`, `docs/redesign-v4/AUDIT.md`.
   `cases/*/case.json` dosyalarını yalnızca işler sayfalarına geldiğinde oku.
2. Kodu yazmaya başlamadan PLAN.md'deki "Açık kararlar" bölümündeki soruları bana tek seferde sor.
3. Sonra PLAN.md'deki fazları sırayla uygula. Faz 0 ve Faz 2'yi kendin yap; Faz 1, 3 (A/B/C), 4 ve 5 için alt ajan kullan.
   Aynı dosyaya iki ajan aynı anda yazmasın. Faz 5'i, işi yazmamış ayrı bir ajan yapsın.
4. Admin paneline, Prisma şemasına ve messages'taki eski anahtarlara dokunma (AUDIT §d).
5. Her fazdan sonra `npm run typecheck` ve `npm run build`; `redesign-v4` branch'ine aşama aşama commit at. master'a ben onaylamadan merge etme.
6. Benimle Türkçe konuş. Her faz bitince 2-3 cümlelik özet ve gerekiyorsa ekran görüntüsü ver.
7. Oturum sonunda `/toparla` ile hafızaya özet yaz.

---
