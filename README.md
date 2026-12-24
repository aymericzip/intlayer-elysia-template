# Elysia + Intlayer template

An Elysia server that answers in the language of each user: English, French or Spanish.

[Setup guide](https://intlayer.org/doc/environment/elysia) · [Intlayer on GitHub](https://github.com/aymericzip/intlayer)

## Get started

You need [Bun](https://bun.sh).

```sh
git clone https://github.com/aymericzip/intlayer-elysia-template.git my-app
cd my-app
bun install
bun run dev
```

Ask for a language and the answer follows:

```sh
curl -H "Accept-Language: fr" http://localhost:3000/
```

## Make it yours

| To                       | Do this                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------- |
| Change a text            | Edit [`src/index.content.ts`](./src/index.content.ts), or any other `*.content` file  |
| Add or remove a language | Edit `locales` in [`intlayer.config.ts`](./intlayer.config.ts)                        |
| Translate missing texts  | `bunx intlayer fill` ([AI provider setup](https://intlayer.org/doc/concept/cli/fill)) |

## Why Intlayer

- Each request is answered in the language of the user, errors included.
- Your API and your website can share the same content format and the same tools.
- TypeScript flags a missing or misspelled key.
- Missing translations are filled by the AI provider you choose, with your own key.

[Read more about Intlayer](https://intlayer.org/doc/why)

## Going further

- [Step-by-step guide](https://intlayer.org/doc/environment/elysia)
- [Everything a content file can do](https://intlayer.org/doc/concept/content)
- [Configuration options](https://intlayer.org/doc/concept/configuration)
- [Discord](https://discord.gg/7uxamYVeCk) for questions, [GitHub issues](https://github.com/aymericzip/intlayer/issues) for bugs
