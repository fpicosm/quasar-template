import { createI18n } from "vue-i18n";
import es from "./messages/es";

const messages = {
  es,
};

export type MessageLanguages = keyof typeof messages;
export type MessageSchema = (typeof messages)["es"];

declare module "vue-i18n" {
  export interface DefineLocaleMessage extends MessageSchema {}
}

const i18n = createI18n<{ message: MessageSchema }, MessageLanguages>({
  locale: "es",
  legacy: false,
  messages,
});

export default i18n;
