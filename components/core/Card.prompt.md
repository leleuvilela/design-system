The base raised surface — wrap content in it and optionally pair with `CardHeader`. Add `interactive` for hover lift, `accent` for a colored top edge.

```jsx
<Card accent="mauve" interactive>
  <CardHeader title="Projeto" subtitle="Atualizado agora" action={<Badge tone="success" dot>Live</Badge>} />
  <p>Conteúdo do card…</p>
</Card>
```

Props: `accent`, `interactive`, `padding`. `CardHeader` takes `title`, `subtitle`, `action`.
