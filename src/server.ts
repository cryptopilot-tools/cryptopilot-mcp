import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer, getConfiguredProviderIds } from "./create-server.js";

async function main(): Promise<void> {
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);

  const providerIds = getConfiguredProviderIds();
  console.error(
    providerIds.length > 0
      ? `cryptopilot-mcp running on stdio with providers: ${providerIds.join(", ")}`
      : "cryptopilot-mcp running on stdio with no configured providers",
  );
}

main().catch((error: unknown) => {
  console.error("Server error:", error);
  process.exit(1);
});
