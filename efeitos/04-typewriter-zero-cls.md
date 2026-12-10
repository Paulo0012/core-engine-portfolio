# 04 — Typewriter Zero-CLS (Máquina de Escrever sem Pulo de Layout)

Efeito de digitação acionado ao entrar na viewport (`useInView`) que **não empurra os elementos abaixo** enquanto o texto vai aparecendo.

---

## Como Funciona

1. **Reserva de Espaço Fantasma**: o texto restante (`text.substring(index)`) é renderizado dentro de `<span className="opacity-0 select-none">`. Assim, o parágrafo já ocupa sua altura definitiva desde o primeiro frame (**CLS = 0**).
2. **Disparo Único na Rolagem**: `useInView(ref, { once: true, margin: "-100px" })` somado a `hasStarted.current` garante que a digitação inicie apenas quando o visitante chega na seção "Sobre Mim".
3. **Cursor Piscante**: barra vertical (`w-2 h-5 bg-gn-highlight animate-pulse`) posicionada logo após o último caractere digitado.

---

## Onde Está Aplicado

- Componente: `frontend/src/components/ui/TypewriterBio.tsx`
- Seção: `frontend/src/components/dashboard/AboutSection.tsx`

---

## Trecho Chave de Referência

```tsx
<p>
  <span>{text1.substring(0, index1)}</span>
  <Cursor visible={isTyping1} />
  <span className="opacity-0 select-none">{text1.substring(index1)}</span>
</p>
```
