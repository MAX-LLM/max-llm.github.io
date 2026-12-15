# MAX-LLM Lab

[The MAX-LLM Lab website](https://max-llm.github.io/) is a static GitHub Pages site. The team directory, research themes and contact details are in [index.html](index.html). GitHub Pages serves the root of the `main` branch. No build tools are needed.

## Update a profile

Edit the corresponding `article` in the team section. To add a person, copy an article, change the details and use the appropriate `data-group` value. Keep the group ID on the first person in each group so links from the previous website still work. Each ID should appear only once.

Place approved portraits in `assets/people/` without camera metadata. Keep the person's name in the image alt text. If a portrait is unavailable, use the initials pattern in the student section.

## Preview changes

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and visit [the local site](http://127.0.0.1:8000/). Test the role filters, the mobile menu and the links below before publishing.

- [Research staff](https://max-llm.github.io/#research-staff)
- [PhD students](https://max-llm.github.io/#phd-students)
- [MSc and medical students](https://max-llm.github.io/#masters-medical-students)

The `/team/` shortcut leads to the same directory. The [CALREP Atlas](https://max-llm.github.io/CALREP_atlas/) is published separately.

## Assets

The lab mark, social preview and team portraits came from the original team page. The decorative brain illustration was generated with OpenAI image generation. DM Sans and Newsreader are self-hosted under the SIL Open Font License. The GitHub mark is from Primer Octicons. The accompanying licence files are in [assets](assets/).
