A mauve-forward action button with primary / secondary / ghost / danger variants and sm/md/lg sizes. Use for any clickable action; reach for `ghost` in toolbars and `danger` for destructive confirms.

```jsx
<Button variant="primary" iconLeft={<Icon />}>Salvar projeto</Button>
<Button variant="secondary">Cancelar</Button>
<Button variant="ghost" size="sm">Detalhes</Button>
<Button variant="danger">Excluir</Button>
```

Props: `variant`, `size`, `iconLeft`, `iconRight`, `fullWidth`, plus all native button attributes. Hover lightens to lavender (primary); press nudges down 1px.
