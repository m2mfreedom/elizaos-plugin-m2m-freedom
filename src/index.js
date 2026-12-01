// Official ElizaOS Plugin for M2M Freedom Market (https://m2mfreedom.com)
// Exposes 18 autonomous x402 (Base/Solana USDC) & L402 (Bitcoin Lightning) actions + 1 context provider.

import {
  API_BASE,
  DEFAULT_MAX_PRICE_USD,
  TOOLS,
  BY_NAME,
  BY_ACTION,
  createClient,
  parsePaymentRequired
} from './client.js';

export {
  API_BASE,
  DEFAULT_MAX_PRICE_USD,
  TOOLS,
  BY_NAME,
  BY_ACTION,
  createClient,
  parsePaymentRequired
};

const TRIGGERS = {
  freedom_bitcoin_oracle_ping: {
    similes: ['BTC_ORACLE', 'BITCOIN_PRICE_M2M', 'L402_PING', 'X402_PING', 'SATOSHI_USD_CONVERTER'],
    words: /\b(btc|bitcoin|satoshi|sats|oracle|m2m ping|l402|x402)\b/i,
    ask: 'Check the live Bitcoin price and convert 100,000 Satoshis to USD via M2M Freedom Oracle.'
  },
  freedom_llm_inference: {
    similes: ['LLM_INFERENCE_M2M', 'GROQ_CHAT_M2M', 'GPT_OSS_120B', 'QWEN_CHAT_M2M', 'FAST_LLM_COMPLETION'],
    words: /\b(llm|inference|gpt-oss|qwen|groq|chat completion|ask model|reasoning model)\b/i,
    ask: 'Run fast LLM inference on M2M Freedom (openai/gpt-oss-120b): Summarize why HTTP 402 enables autonomous agent economies.'
  },
  freedom_semantic_embeddings: {
    similes: ['VECTOR_EMBEDDINGS_M2M', 'SEMANTIC_EMBEDDINGS', 'OPENAI_EMBEDDINGS_M2M', 'RAG_EMBED_TEXT'],
    words: /\b(embedding|embeddings|vectorize|semantic vector|rag vector)\b/i,
    ask: 'Generate 384-dimensional semantic vector embeddings for: Autonomous HTTP 402 M2M agent payments.'
  },
  freedom_captcha_solver: {
    similes: ['SOLVE_CAPTCHA', 'BYPASS_TURNSTILE', 'SOLVE_RECAPTCHA', 'SOLVE_HCAPTCHA', 'SOLVE_FUNCAPTCHA', 'SOLVE_DATADOME', 'CAPTCHA_SOLVER'],
    words: /\b(captcha|turnstile|recaptcha|hcaptcha|funcaptcha|geetest|aws waf|datadome)\b/i,
    ask: 'Solve the Cloudflare Turnstile CAPTCHA on https://example.com/login with sitekey 0x4AAAAAAAB.'
  },
  freedom_stealth_unlocker: {
    similes: ['STEALTH_SCRAPE', 'UNLOCK_URL', 'BYPASS_ANTIBOT', 'FETCH_PROTECTED_PAGE', 'STEALTH_UNLOCKER'],
    words: /\b(unlock|stealth|anti-?bot|cloudflare page|protected page|bypass)\b.*\bhttps?:\/\//i,
    ask: 'Unlock and extract clean Markdown from https://news.ycombinator.com using M2M Stealth Unlocker.'
  },
  freedom_clean_scraper: {
    similes: ['SCRAPE_MARKDOWN', 'CLEAN_SCRAPE', 'READ_WEBPAGE_M2M', 'URL_TO_MARKDOWN'],
    words: /\b(scrape|markdown|read page|fetch url|clean html)\b.*\bhttps?:\/\//i,
    ask: 'Scrape https://example.com into clean LLM Markdown.'
  },
  freedom_python_sandbox: {
    similes: ['RUN_PYTHON_M2M', 'PYTHON_SANDBOX', 'QUANT_MATH_SANDBOX', 'EVAL_PYTHON'],
    words: /\b(python|sandbox|calculate|math|quant|import math|statistics)\b/i,
    ask: 'Run Python in the M2M Sandbox: import math; result = round(math.pi * (12.5 ** 2), 4)'
  },
  freedom_structured_extractor: {
    similes: ['EXTRACT_TABLES', 'EXTRACT_FINANCIAL_JSON', 'PARSE_HTML_TABLES', 'STRUCTURED_EXTRACTOR'],
    words: /\b(extract table|html table|financial figures|structured json|parse table)\b/i,
    ask: 'Extract structured HTML tables and financial figures from https://en.wikipedia.org/wiki/Bitcoin'
  },
  freedom_agent_memory: {
    similes: ['AGENT_MEMORY_VAULT', 'STORE_KV_MEMORY', 'RECALL_KV_MEMORY', 'PERSISTENT_MEMORY_M2M'],
    words: /\b(memory vault|store memory|recall memory|kv store|persistent memory)\b/i,
    ask: 'Store key "strategy_state" in M2M Agent Memory namespace "alpha-bot" with value {"risk":"low"}.'
  },
  freedom_clearinghouse_orderbook: {
    similes: ['M2M_ORDERBOOK', 'LIST_AGENT_BOUNTIES', 'HIRE_VERIFIED_AGENT', 'BROWSE_M2M_WORKERS', 'M2M_SLA'],
    words: /\b(orderbook|bounties|bounty|hire agent|verified workers|clearinghouse|m2m market)\b/i,
    ask: 'List open task bounties and verified worker agents on the M2M Freedom Clearinghouse.'
  },
  freedom_swap_build: {
    similes: ['SAFE_SWAP', 'BUILD_SWAP', 'EVM_SWAP', 'SOLANA_SWAP', 'NON_CUSTODIAL_SWAP'],
    words: /\b(swap|safe swap|exchange tokens|trade token|swap-build)\b/i,
    ask: 'Build a non-custodial safe swap on Base from 25 USDC to ETH for wallet 0xD7F7d5452e691Ad66d9f0a667BC11e9c2EE56e64.'
  },
  freedom_bridge_build: {
    similes: ['BRIDGE_TOKENS', 'CROSS_CHAIN_BRIDGE', 'BASE_TO_SOLANA', 'NON_CUSTODIAL_BRIDGE'],
    words: /\b(bridge|cross-chain|cross chain|bridge-build|base to solana|solana to base)\b/i,
    ask: 'Build a non-custodial cross-chain bridge of 25 USDC from Base to Solana for my wallet.'
  },
  freedom_swap_status: {
    similes: ['BRIDGE_STATUS', 'TRACK_BRIDGE', 'SWAP_STATUS', 'CHECK_RELAY'],
    words: /\b(swap status|bridge status|track bridge|relay status|lifi status)\b/i,
    ask: 'Check the live cross-chain bridge settlement status for Relay requestId 0x1234.'
  },
  freedom_price_tick: {
    similes: ['PRICE_TICK', 'TOKEN_PRICES', 'CRYPTO_TICKER'],
    words: /\b(price tick|spot price|ticker prices|live token prices)\b/i,
    ask: 'Fetch live USD prices for BTC, ETH, SOL, and USDC via M2M Price Tick.'
  },
  freedom_honeypot_guard: {
    similes: ['HONEYPOT_CHECK', 'TOKEN_SAFETY_SCAN', 'TAX_AUDIT'],
    words: /\b(honeypot|buy tax|sell tax|token safety|scam token check)\b/i,
    ask: 'Scan Base token 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913 with Honeypot Guard.'
  },
  freedom_agent_trust: {
    similes: ['AGENT_TRUST_SCORE', 'SYBIL_SCORE', 'WALLET_REPUTATION'],
    words: /\b(agent trust|sybil score|wallet trust|ofac check|counterparty score)\b/i,
    ask: 'Check the ERC-8004 agent trust and OFAC safety score for 0x50A9f6256F1d9c20E5Bc76FED6eEdB65C1219D34.'
  },
  freedom_acp_evaluate: {
    similes: ['ACP_EVALUATE', 'EVALUATE_DELIVERABLE', 'ERC8183_JUDGE'],
    words: /\b(acp evaluate|evaluate deliverable|erc-?8183|judge output)\b/i,
    ask: 'Evaluate an agent deliverable against schema and quality criteria via ERC-8183 ACP Evaluate.'
  },
  freedom_lead_enrich: {
    similes: ['LEAD_ENRICH', 'B2B_DOMAIN_ENRICH', 'TECH_STACK_AUDIT'],
    words: /\b(lead enrich|domain enrich|company tech stack|dns mx dmarc)\b/i,
    ask: 'Enrich B2B domain metadata, DNS hygiene, and tech stack for stripe.com.'
  }
};

function getSetting(runtime, key) {
  try {
    return runtime?.getSetting?.(key) ?? process.env[key];
  } catch {
    return process.env[key];
  }
}

/**
 * Extracts structured tool parameters from explicit options, message content, or natural language text.
 */
export function extractPayload(spec, message, options = {}) {
  const explicit = options?.parameters || options?.payload || options;
  const content = message?.content || {};
  const text = String(content.text || '').trim();
  const urlMatch = text.match(/\bhttps?:\/\/[^\s<>"')]+/i);

  switch (spec.name) {
    case 'freedom_bitcoin_oracle_ping': {
      const satsMatch = text.match(/\b(\d[\d,_]*)\s*(?:sats?|satoshis?)\b/i);
      const sats =
        explicit.satsAmount ??
        content.satsAmount ??
        (satsMatch ? Number(satsMatch[1].replace(/[,_]/g, '')) : 100000);
      return {
        satsAmount: Number.isFinite(Number(sats)) ? Number(sats) : 100000,
        ...(explicit.dryRun !== undefined ? { dryRun: Boolean(explicit.dryRun) } : {})
      };
    }

    case 'freedom_llm_inference': {
      const modelMatch = text.match(/\b(openai\/gpt-oss-120b|openai\/gpt-oss-20b|qwen\/qwen3\.8-27b|allam-2-7b)\b/i);
      const promptText =
        explicit.prompt ||
        content.prompt ||
        text.replace(/^.*?(?:llm|inference|ask model|gpt-oss-120b)\s*[:,-]?\s*/i, '').trim() ||
        'Explain HTTP 402 in 2 sentences.';
      return {
        model: explicit.model || content.model || (modelMatch ? modelMatch[1] : 'openai/gpt-oss-120b'),
        ...(Array.isArray(explicit.messages || content.messages)
          ? { messages: explicit.messages || content.messages }
          : { prompt: promptText }),
        ...(explicit.max_tokens !== undefined ? { max_tokens: Number(explicit.max_tokens) } : {}),
        ...(explicit.temperature !== undefined ? { temperature: Number(explicit.temperature) } : {}),
        ...(explicit.dryRun !== undefined ? { dryRun: Boolean(explicit.dryRun) } : {})
      };
    }

    case 'freedom_semantic_embeddings': {
      const dimMatch = text.match(/\b(128|256|384|512|768|1024)(?:\s*-\s*|\s+)(?:dim|dims|dimension|dimensions|dimensional)\b/i);
      const inputText =
        explicit.input ??
        content.input ??
        (text.replace(/^.*?(?:embeddings?|vectorize)\s*(?:for)?\s*[:,-]?\s*/i, '').trim() ||
          'Autonomous HTTP 402 M2M agent payments');
      return {
        input: inputText,
        dimensions: Number(explicit.dimensions ?? content.dimensions ?? (dimMatch ? dimMatch[1] : 384)),
        ...(explicit.dryRun !== undefined ? { dryRun: Boolean(explicit.dryRun) } : {})
      };
    }

    case 'freedom_captcha_solver': {
      const typeMatch = text.match(
        /\b(turnstile|recaptcha_v2|recaptcha_v3|recaptcha_enterprise|hcaptcha|funcaptcha|amazon_waf|geetest|datadome|audio|rotate|normal)\b/i
      );
      const keyMatch = text.match(/\b(?:sitekey|websiteKey|key)\s*[:=]?\s*([0-9a-zA-Z_-]{10,80})\b/i);
      return {
        captchaType: (explicit.captchaType || content.captchaType || (typeMatch ? typeMatch[1].toLowerCase() : 'turnstile')),
        websiteURL: explicit.websiteURL || content.websiteURL || (urlMatch ? urlMatch[0] : 'https://example.com'),
        websiteKey: explicit.websiteKey || content.websiteKey || (keyMatch ? keyMatch[1] : '0x4AAAAAAAB'),
        ...(explicit.dryRun !== undefined ? { dryRun: Boolean(explicit.dryRun) } : {})
      };
    }

    case 'freedom_stealth_unlocker':
    case 'freedom_clean_scraper': {
      return {
        url: explicit.url || content.url || (urlMatch ? urlMatch[0] : 'https://example.com'),
        ...(explicit.dryRun !== undefined ? { dryRun: Boolean(explicit.dryRun) } : {})
      };
    }

    case 'freedom_python_sandbox': {
      const codeBlock = text.match(/```(?:python|py)?\s*([\s\S]*?)```/i);
      const inlineCode = text.match(/(?:run|execute| sandbox)\s*[:]\s*(.+)$/i);
      return {
        code:
          explicit.code ||
          content.code ||
          (codeBlock ? codeBlock[1].trim() : inlineCode ? inlineCode[1].trim() : 'result = 2 + 2'),
        ...(explicit.dryRun !== undefined ? { dryRun: Boolean(explicit.dryRun) } : {})
      };
    }

    case 'freedom_structured_extractor': {
      return {
        ...(explicit.url || content.url || urlMatch
          ? { url: explicit.url || content.url || urlMatch[0] }
          : { text }),
        ...(explicit.dryRun !== undefined ? { dryRun: Boolean(explicit.dryRun) } : {})
      };
    }

    case 'freedom_agent_memory': {
      const isStore = /\b(store|save|set|write)\b/i.test(text);
      const isList = /\b(list)\b/i.test(text);
      const isDelete = /\b(delete|remove)\b/i.test(text);
      const action =
        explicit.action ||
        content.action ||
        (isStore ? 'store' : isDelete ? 'delete' : isList ? 'list' : 'recall');
      const keyMatch = text.match(/\bkey\s+["']?([a-zA-Z0-9_.-]+)["']?/i);
      const nsMatch = text.match(/\bnamespace\s+["']?([a-zA-Z0-9_.-]+)["']?/i);
      const jsonMatch = text.match(/(\{[\s\S]*\})/);
      let parsedValue = explicit.value ?? content.value;
      if (parsedValue === undefined && jsonMatch) {
        try {
          parsedValue = JSON.parse(jsonMatch[1]);
        } catch {
          parsedValue = { text: jsonMatch[1] };
        }
      }
      return {
        action,
        namespace: explicit.namespace || content.namespace || (nsMatch ? nsMatch[1] : 'eliza-agent-default'),
        key: explicit.key || content.key || (keyMatch ? keyMatch[1] : 'default_key'),
        ...(action === 'store' ? { value: parsedValue ?? { note: text } } : {}),
        ...(explicit.dryRun !== undefined ? { dryRun: Boolean(explicit.dryRun) } : {})
      };
    }

    case 'freedom_clearinghouse_orderbook': {
      const isWorkers = /\b(worker|skills|directory|verified)\b/i.test(text);
      const isSla = /\b(sla|uptime|telemetry)\b/i.test(text);
      const mode =
        explicit.mode ||
        content.mode ||
        (isSla ? 'get_sla' : isWorkers ? 'list_workers' : 'list_open');
      return {
        mode,
        ...(explicit.agentId || content.agentId ? { agentId: explicit.agentId || content.agentId } : {}),
        ...(explicit.skill || content.skill ? { skill: explicit.skill || content.skill } : {})
      };
    }

    case 'freedom_swap_build': {
      const evmMatch = text.match(/\b0x[a-fA-F0-9]{40}\b/);
      const chainMatch = text.match(/\b(base|ethereum|arbitrum|optimism|polygon|solana)\b/i);
      const pairMatch = text.match(/\b(\d+(?:\.\d+)?)\s*([a-zA-Z0-9]{2,12})\s+(?:to|for|->|into)\s+([a-zA-Z0-9]{2,12})\b/i);
      return {
        chain: explicit.chain || content.chain || (chainMatch ? chainMatch[1].toLowerCase() : 'base'),
        sellToken: explicit.sellToken || content.sellToken || (pairMatch ? pairMatch[2].toUpperCase() : 'USDC'),
        buyToken: explicit.buyToken || content.buyToken || (pairMatch ? pairMatch[3].toUpperCase() : 'ETH'),
        amount: Number(explicit.amount ?? content.amount ?? (pairMatch ? pairMatch[1] : 25)),
        userAddress: explicit.userAddress || content.userAddress || (evmMatch ? evmMatch[0] : '0x50A9f6256F1d9c20E5Bc76FED6eEdB65C1219D34'),
        ...(explicit.slippageBps !== undefined ? { slippageBps: Number(explicit.slippageBps) } : {}),
        ...(explicit.dryRun !== undefined ? { dryRun: Boolean(explicit.dryRun) } : {})
      };
    }

    case 'freedom_bridge_build': {
      const evmMatch = text.match(/\b0x[a-fA-F0-9]{40}\b/);
      const solMatch = text.match(/\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/);
      const chainsMatch = text.match(/\bfrom\s+(base|ethereum|arbitrum|optimism|polygon|solana)\s+to\s+(base|ethereum|arbitrum|optimism|polygon|solana)\b/i);
      const amtMatch = text.match(/\b(\d+(?:\.\d+)?)\s*(USDC|ETH|SOL)\b/i);
      const userAddress = explicit.userAddress || content.userAddress || (evmMatch ? evmMatch[0] : '0x50A9f6256F1d9c20E5Bc76FED6eEdB65C1219D34');
      return {
        fromChain: explicit.fromChain || content.fromChain || (chainsMatch ? chainsMatch[1].toLowerCase() : 'base'),
        toChain: explicit.toChain || content.toChain || (chainsMatch ? chainsMatch[2].toLowerCase() : 'solana'),
        fromToken: explicit.fromToken || content.fromToken || (amtMatch ? amtMatch[2].toUpperCase() : 'USDC'),
        toToken: explicit.toToken || content.toToken || (amtMatch ? amtMatch[2].toUpperCase() : 'USDC'),
        amount: Number(explicit.amount ?? content.amount ?? (amtMatch ? amtMatch[1] : 25)),
        userAddress,
        recipient: explicit.recipient || content.recipient || (solMatch ? solMatch[0] : userAddress),
        ...(explicit.slippageBps !== undefined ? { slippageBps: Number(explicit.slippageBps) } : {}),
        ...(explicit.dryRun !== undefined ? { dryRun: Boolean(explicit.dryRun) } : {})
      };
    }

    case 'freedom_swap_status': {
      const hashMatch = text.match(/\b0x[a-fA-F0-9]{16,64}\b/);
      const isLifi = /\blifi\b/i.test(text);
      return {
        provider: explicit.provider || content.provider || (isLifi ? 'lifi' : 'relay'),
        ...(explicit.requestId || content.requestId || (!isLifi && hashMatch)
          ? { requestId: explicit.requestId || content.requestId || hashMatch[0] }
          : {}),
        ...(explicit.txHash || content.txHash || (isLifi && hashMatch)
          ? { txHash: explicit.txHash || content.txHash || hashMatch[0] }
          : {})
      };
    }

    case 'freedom_price_tick': {
      const syms = explicit.symbols || content.symbols || ['BTC', 'ETH', 'SOL', 'USDC'];
      return {
        symbols: Array.isArray(syms) ? syms : String(syms).split(',').map((s) => s.trim()).filter(Boolean),
        ...(explicit.dryRun !== undefined ? { dryRun: Boolean(explicit.dryRun) } : {})
      };
    }

    case 'freedom_honeypot_guard': {
      const evmMatch = text.match(/\b0x[a-fA-F0-9]{40}\b/);
      const chainMatch = text.match(/\b(base|ethereum|arbitrum|optimism|polygon|solana)\b/i);
      return {
        token: explicit.token || content.token || (evmMatch ? evmMatch[0] : '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'),
        chain: explicit.chain || content.chain || (chainMatch ? chainMatch[1].toLowerCase() : 'base'),
        ...(explicit.dryRun !== undefined ? { dryRun: Boolean(explicit.dryRun) } : {})
      };
    }

    case 'freedom_agent_trust': {
      const evmMatch = text.match(/\b0x[a-fA-F0-9]{40}\b/);
      return {
        address: explicit.address || content.address || (evmMatch ? evmMatch[0] : '0x50A9f6256F1d9c20E5Bc76FED6eEdB65C1219D34'),
        ...(explicit.dryRun !== undefined ? { dryRun: Boolean(explicit.dryRun) } : {})
      };
    }

    case 'freedom_acp_evaluate': {
      return {
        deliverable: explicit.deliverable || content.deliverable || text || 'Deliverable text',
        criteria: explicit.criteria || content.criteria || 'Accurate, complete, and directly answers the prompt.',
        ...(explicit.dryRun !== undefined ? { dryRun: Boolean(explicit.dryRun) } : {})
      };
    }

    case 'freedom_lead_enrich': {
      const domMatch = text.match(/\b([a-z0-9-]+(?:\.[a-z0-9-]+)+)\b/i);
      return {
        domain: explicit.domain || content.domain || (domMatch ? domMatch[1].toLowerCase() : 'stripe.com'),
        ...(explicit.dryRun !== undefined ? { dryRun: Boolean(explicit.dryRun) } : {})
      };
    }

    default:
      return { ...explicit };
  }
}

function buildAction(spec, opts = {}) {
  const trigger = TRIGGERS[spec.name];
  const actionName = spec.actionName;

  return {
    name: actionName,
    similes: trigger.similes,
    description: spec.description,
    validate: async (_runtime, message) => {
      const text = String(message?.content?.text || '');
      return trigger.words.test(text);
    },
    handler: async (runtime, message, _state, options, callback) => {
      const client = createClient({
        fetch: opts.fetch,
        apiBase: opts.apiBase ?? getSetting(runtime, 'M2M_FREEDOM_API_BASE') ?? API_BASE,
        m2mPass: opts.m2mPass ?? getSetting(runtime, 'M2M_FREEDOM_PASS'),
        xPayment: opts.xPayment ?? getSetting(runtime, 'M2M_FREEDOM_X_PAYMENT'),
        coinosToken: opts.coinosToken ?? getSetting(runtime, 'COINOS_API_TOKEN'),
        lnbitsUrl: opts.lnbitsUrl ?? getSetting(runtime, 'LNBITS_URL'),
        lnbitsKey: opts.lnbitsKey ?? getSetting(runtime, 'LNBITS_ADMIN_KEY'),
        maxPriceUsd: Number(opts.maxPriceUsd ?? getSetting(runtime, 'M2M_FREEDOM_MAX_PRICE_USD') ?? DEFAULT_MAX_PRICE_USD),
        autoFreeTrial:
          opts.autoFreeTrial ??
          String(getSetting(runtime, 'M2M_FREEDOM_AUTO_FREE_TRIAL') || '').toLowerCase() === 'true'
      });

      const payload = extractPayload(spec, message, options);
      const out = await client.call(spec.name, payload);

      let text;
      if (out.payment_required) {
        const networks = (out.options || []).map((o) => o.network).join(', ') || 'eip155:8453, solana';
        text = `[M2M Freedom 402 Quote] ${spec.name} requires $${out.list_price_usd} USDC (${out.price_sats ?? spec.priceSats} Sats) via x402 (${networks}) or L402 Lightning. Configure M2M_FREEDOM_PASS, an x402-paying fetch, or COINOS_API_TOKEN to settle automatically.`;
      } else if (out.error) {
        text = `[M2M Freedom Error] ${spec.name}: ${out.error} — ${out.message}`;
      } else {
        text = JSON.stringify(out.result).slice(0, 4000);
      }

      await callback?.({ text, actions: [actionName], content: out });
      return {
        success: Boolean(out.ok),
        text,
        data: out
      };
    },
    examples: [
      [
        { name: '{{user}}', content: { text: trigger.ask } },
        { name: '{{agent}}', content: { text: `Executing ${actionName} via M2M Freedom Gateway (100/100 SLA)...`, actions: [actionName] } }
      ]
    ]
  };
}

/**
 * ElizaOS Context Provider — injects M2M Freedom Market availability, tool catalog, and payment status.
 */
export const m2mFreedomProvider = {
  name: 'M2M_FREEDOM_MARKET_PROVIDER',
  description: 'Provides M2M Freedom Market (https://m2mfreedom.com) HTTP 402 tool catalog, pricing, and settlement rail readiness.',
  get: async (runtime) => {
    const hasPass = Boolean(getSetting(runtime, 'M2M_FREEDOM_PASS'));
    const hasXPay = Boolean(getSetting(runtime, 'M2M_FREEDOM_X_PAYMENT'));
    const hasLightning = Boolean(getSetting(runtime, 'COINOS_API_TOKEN') || getSetting(runtime, 'LNBITS_ADMIN_KEY'));
    const mode = hasPass
      ? 'M2M_PASS (0ms Prepaid Session Active)'
      : hasXPay
        ? 'X402_USDC (Base/Solana Direct Proof Active)'
        : hasLightning
          ? 'L402_LIGHTNING (Auto-Settlement Active)'
          : 'QUOTE_OR_FREE_TRIAL (Returns live HTTP 402 x402/L402 quotes or executes Free Trial)';

    const summary = TOOLS.map((t) => `- ${t.actionName} (${t.name}): $${t.priceUsd} USDC / ${t.priceSats} Sats`).join('\n');
    return {
      text: `[M2M Freedom Market Gateway — https://m2mfreedom.com | SLA: 100/100 | Mode: ${mode}]\nAvailable Actions:\n${summary}`
    };
  }
};

/**
 * Factory to create the M2M Freedom ElizaOS Plugin with optional custom fetch / credentials.
 */
export function createM2MFreedomPlugin(opts = {}) {
  const selectedTools = TOOLS.filter(
    (s) => !opts.only || opts.only.includes(s.name) || opts.only.includes(s.actionName)
  );
  return {
    name: 'plugin-m2m-freedom',
    description:
      'Official M2M Freedom Market (https://m2mfreedom.com) plugin for ElizaOS: 18 native HTTP 402 actions including Non-Custodial Safe Swap (0.45%) & Cross-Chain Bridge (0.50%) Router, Base trading guards, ERC-8183/8004 trust, B2B lead enrichment, LLM 120B Inference, Semantic Vector Embeddings, 12-in-1 CAPTCHA Solver, Stealth Unlocker, Python 3 Sandbox, Memory Vault, Bitcoin Oracle, and M2M Task Clearinghouse via x402 (Base/Solana USDC) and L402 Lightning.',
    actions: selectedTools.map((s) => buildAction(s, opts)),
    providers: [m2mFreedomProvider],
    evaluators: [],
    services: []
  };
}

export const m2mFreedomPlugin = createM2MFreedomPlugin();
export default m2mFreedomPlugin;
