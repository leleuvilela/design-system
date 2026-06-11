A controlled toggle with a mauve "on" track and optional inline label.

```jsx
const [on, setOn] = React.useState(true);
<Switch checked={on} onChange={setOn} label="Modo escuro" />
```

Props: `checked`, `onChange(next)`, `disabled`, `size`, `label`.
