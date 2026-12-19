/**
 * Cria (uma vez) o ambiente e o agente do Pearcrow Fix no Claude Managed Agents e imprime os ids para a Vercel.
 * Rodar de novo ATUALIZA o agente existente (nova versão) em vez de criar outro, quando PEARCROW_FIX_AGENT_ID existe.
 *
 *   ANTHROPIC_API_KEY=sk-ant-... npx tsx scripts/fix-agent-setup.ts
 *   (ou depois de `ant auth login`, sem a chave)
 *
 * Saída: PEARCROW_FIX_ENVIRONMENT_ID e PEARCROW_FIX_AGENT_ID, para colar nas variáveis do projeto na Vercel.
 */
import Anthropic from "@anthropic-ai/sdk";
import { FIX_AGENT_MODEL, FIX_AGENT_SYSTEM } from "../src/lib/server/fix-agent";

const client = new Anthropic();

const tools = [
  {
    type: "agent_toolset_20260401" as const,
    // ninguém assiste a sessão: as ferramentas do sandbox rodam sem pedir aprovação. O sandbox é isolado e o token
    // do GitHub nunca entra nele (o proxy de git da Anthropic injeta na saída).
    default_config: { enabled: true, permission_policy: { type: "always_allow" as const } },
    configs: [
      { name: "web_fetch" as const, enabled: false },
      { name: "web_search" as const, enabled: false },
    ],
  },
];

async function main() {
  let environmentId = process.env.PEARCROW_FIX_ENVIRONMENT_ID?.trim();
  if (!environmentId) {
    const environment = await client.beta.environments.create({
      name: "pearcrow-fix",
      // rede fechada: só os registros de pacotes (npm, PyPI...) para instalar as dependências do projeto.
      // O git push passa pelo proxy de git da Anthropic.
      config: { type: "cloud", networking: { type: "limited", allow_package_managers: true, allow_mcp_servers: false } },
    });
    environmentId = environment.id;
  }

  const existing = process.env.PEARCROW_FIX_AGENT_ID?.trim();
  let agentId: string;
  if (existing) {
    const current = await client.beta.agents.retrieve(existing);
    const updated = await client.beta.agents.update(existing, { version: current.version, model: FIX_AGENT_MODEL, system: FIX_AGENT_SYSTEM, tools });
    agentId = updated.id;
    console.log(`Updated agent to version ${updated.version}`);
  } else {
    const agent = await client.beta.agents.create({ name: "Pearcrow Fix", description: "Fixes production problems found by the Pearcrow check and pushes a branch.", model: FIX_AGENT_MODEL, system: FIX_AGENT_SYSTEM, tools });
    agentId = agent.id;
  }

  console.log(`PEARCROW_FIX_ENVIRONMENT_ID=${environmentId}`);
  console.log(`PEARCROW_FIX_AGENT_ID=${agentId}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
