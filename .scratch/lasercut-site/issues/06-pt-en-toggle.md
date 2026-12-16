# 06: Toggle PT|EN

**What to build:** o visitante pode ler o site todo em português ou inglês. Um botão pequeno "PT|EN" no canto troca todos os textos instantaneamente sem reload; o site nasce em PT; a escolha fica guardada entre visitas.

**Blocked by:** 02 — Hero, 03 — Sobre, 04 — Galeria, 05 — Encomendar/Contacto (todos os textos têm de existir antes de traduzir).

**Status:** done

- [x] Botão PT|EN visível em todas as secções (canto, discreto)
- [x] Dicionário JS com PT e EN para todos os textos do site, incluindo os itens da galeria
- [x] Troca instantânea sem reload; PT é o idioma por defeito
- [x] Preferência guardada em localStorage e aplicada na próxima visita
- [x] `<html lang>` atualizado com o idioma ativo