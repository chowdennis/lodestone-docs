import DefaultTheme from "vitepress/theme";
import type { Theme } from "vitepress";
import JobGroups from "./components/JobGroups.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // Front page: module cards grouped by the five key jobs (data in index.md).
    app.component("JobGroups", JobGroups);
  },
} satisfies Theme;
