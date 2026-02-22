import { BasePlugin, PluginManifest, PluginTool } from "@phantasy/core";

export class UzoraPlugin extends BasePlugin {
  readonly name = "zora";
  readonly version = "1.0.0";

  getManifest(): PluginManifest {
    return {
      name: this.name,
      version: this.version,
      description: "zora plugin for Phantasy",
      author: "Phantasy",
      license: "BUSL-1.1",
      repository: "https://github.com/phantasy-bot/plugin-zora",
    };
  }

  getTools(): PluginTool[] {
    return [];
  }

  async initialize(): Promise<void> {
    console.log("[UzoraPlugin] Initialized");
  }
}

export default UzoraPlugin;
