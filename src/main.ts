import { mount } from "svelte";
import "./app.css";
import App from "./App.svelte";
import { registerWebMcpTools } from "./lib/webmcp";

const target = document.getElementById("app");
if (!target) throw new Error("Missing #app element");

const app = mount(App, { target });

registerWebMcpTools();

export default app;
