# Third party design skills

Both directories here are vendored copies of external, MIT licensed projects.
They are not original work in this repository. Each keeps its upstream
`LICENSE` file alongside it, as MIT requires.

They are committed rather than installed so the design rules that shaped this
page travel with the code, and future changes stay consistent with it.

| Directory | Upstream | Licence |
| --- | --- | --- |
| `taste-skill/` | https://github.com/Leonxlnx/taste-skill | MIT, Copyright (c) 2026 Leonxlnx |
| `ui-ux-pro-max/` | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | MIT, Copyright (c) 2024 Next Level Builder |

`taste-skill/` contains only `skills/taste-skill/SKILL.md` from upstream.
`ui-ux-pro-max/` is the full `.claude/skills/ui-ux-pro-max` directory, including
its reference data.

To refresh either one:

```bash
git clone --depth 1 https://github.com/Leonxlnx/taste-skill
git clone --depth 1 https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
```

Then copy `skills/taste-skill/` and `.claude/skills/ui-ux-pro-max/` into this
directory, keeping the `LICENSE` files.
