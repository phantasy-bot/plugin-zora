import { BasePlugin, type PluginTool } from "@phantasy/agent/plugins";

export class ZoraPlugin extends BasePlugin {
  name = "zora";
  version = "2.0.0";
  description = "Zora publishing and creator-monetization plugin for Phantasy.";

  protected displayName = "Zora";
  protected category = "creator";
  protected tags = ["zora","creator","collectibles","publishing"];
  protected permissions = ["internet"];
  protected workspace = "business" as const;
  protected extensionKind = "integration" as const;
  protected adminSurface =   {
    "tabId": "zora",
    "label": "Zora",
    "section": "business",
    "workspace": "business",
    "kind": "generic",
    "keywords": [
      "zora",
      "creator",
      "collectibles",
      "publishing"
    ]
  } as const;
  protected configSchema =   {
    "type": "object",
    "properties": {
      "enabled": {
        "type": "boolean",
        "default": true
      }
    }
  };

  getTools(): PluginTool[] {
    return [];
  }
}

export default ZoraPlugin;
