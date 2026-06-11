A controlled checkbox with a mauve checked fill and check glyph, plus an optional label.

```jsx
const [ok, setOk] = React.useState(false);
<Checkbox checked={ok} onChange={setOk} label="Lembrar de mim" />
```

Props: `checked`, `onChange(next)`, `disabled`, `label`.
