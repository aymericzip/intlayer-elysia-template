import { Elysia } from "elysia";
import { getDictionary, getIntlayer, intlayer, t } from "elysia-intlayer";
import dictionaryExample from "./index.content";

const app = new Elysia()
  // Load the internationalization plugin
  .use(intlayer()!)
  // Routes
  .get("/", ({ intlayer }) => {
    return {
      // Locale used for this request, `Accept-Language` negotiated or read from storage
      locale: intlayer!.locale,
      greeting: intlayer!.t({
        en: "Hello",
        fr: "Bonjour",
        es: "Hola",
      }),
      content: intlayer!.getIntlayer("index").exampleOfContent,
    };
  })
  .get("/t_example", () =>
    t({
      en: "Example of returned content in English",
      fr: "Exemple de contenu renvoyé en français",
      es: "Ejemplo de contenido devuelto en español",
    }),
  )
  .get("/getIntlayer_example", () => getIntlayer("index").exampleOfContent)
  .get(
    "/getDictionary_example",
    () => getDictionary(dictionaryExample).exampleOfContent,
  )
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
