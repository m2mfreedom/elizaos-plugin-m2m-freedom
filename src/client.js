// Official M2M Freedom Market (https://m2mfreedom.com) zero-dependency client for ElizaOS & Autonomous AI Agents.
// Supports x402 v2/v1 (Base USDC & Solana USDC), L402 Bitcoin Lightning (Coinos / LNbits), Prepaid M2M Pass (0ms),
// Free-Trial mode (Oracle, Python Sandbox, Memory Vault), and dryRun pre-checks with strict per-call spend caps.

export const API_BASE = 'https://m2mfreedom.com';
export const DEFAULT_MAX_PRICE_USD = 0.25;

export const TOOLS = [
  {
    name: 'freedom_bitcoin_oracle_ping',
    actionName: 'FREEDOM_BITCOIN_ORACLE',
    path: '/api/v1/router/tools/oracle',
    method: 'POST',
    priceSats: 5,
    priceUsd: 0.005,
    freeTrialEligible: true,
    param: 'satsAmount',
    example: 100000,
    description:
      '5-Satoshi ($0.005 USDC) L402/x402 Icebreaker Handshake & Live Bitcoin Price Oracle (100/100 SLA). Returns live BTC/USD spot rate, Satoshi-to-USD conversion, and an HMAC-SHA256 cryptographic settlement proof. Supports 1 Free Trial call or free dryRun=true pre-check.'
  },
  {
    name: 'freedom_llm_inference',
    actionName: 'FREEDOM_LLM_INFERENCE',
    path: '/api/v1/router/tools/llm',
    method: 'POST',
    priceSats: 10,
    priceUsd: 0.0094,
    freeTrialEligible: true,
    param: 'prompt',
    example: 'Explain HTTP 402 and L402 Lightning in 2 sentences.',
    description:
      'Ultra-Fast OpenAI-Compatible LLM Inference Gateway (10 Sats / $0.0094 USDC | ~500 tokens/sec | 100/100 SLA Atomic Protection). Powered by openai/gpt-oss-120b, openai/gpt-oss-20b, and qwen/qwen3.8-27b. Also available at POST /v1/chat/completions. Supports 2 Free Trial calls/IP or free dryRun=true pre-check.'
  },
  {
    name: 'freedom_semantic_embeddings',
    actionName: 'FREEDOM_SEMANTIC_EMBEDDINGS',
    path: '/api/v1/router/tools/embeddings',
    method: 'POST',
    priceSats: 10,
    priceUsd: 0.0094,
    freeTrialEligible: false,
    param: 'input',
    example: 'Autonomous HTTP 402 M2M agent payments and RAG semantic search',
    description:
      '10-Satoshi ($0.0094 USDC) Deterministic Semantic Vector Embeddings Engine (128-1024 dims, L2-normalized, batch up to 32 texts, <15ms | 100/100 SLA). Also available at OpenAI-compatible POST /v1/embeddings. Supports free dryRun=true pre-check.'
  },
  {
    name: 'freedom_captcha_solver',
    actionName: 'FREEDOM_SOLVE_CAPTCHA',
    path: '/api/v1/router/tools/captcha',
    method: 'POST',
    priceSats: 15,
    priceUsd: 0.0141,
    freeTrialEligible: false,
    param: 'websiteURL',
    example: 'https://example.com/login',
    description:
      '12-in-1 High-Speed CAPTCHA Solver for Autonomous Agents (10-25 Sats / $0.0094-$0.024 USDC | 100/100 SLA Atomic Protection — zero charge if upstream fails). Solves Cloudflare Turnstile (15), Google reCAPTCHA v2/v3 (15) & Enterprise (22), hCaptcha (18), DataDome (25), Arkose FunCaptcha (22), AWS WAF (18), GeeTest (18), Audio (12), Rotate (12), and OCR (10).'
  },
  {
    name: 'freedom_stealth_unlocker',
    actionName: 'FREEDOM_STEALTH_UNLOCKER',
    path: '/api/v1/router/tools/stealth',
    method: 'POST',
    priceSats: 120,
    priceUsd: 0.113,
    freeTrialEligible: false,
    param: 'url',
    example: 'https://news.ycombinator.com',
    description:
      'Stealth Anti-Bot Web Unlocker (120 Sats / $0.113 USDC | 100/100 SLA). Multi-profile browser header rotation (Chrome/Safari/Firefox) that unlocks bot-protected pages into clean LLM-ready Markdown, OpenGraph metadata, and extracted JSON-LD.'
  },
  {
    name: 'freedom_clean_scraper',
    actionName: 'FREEDOM_CLEAN_SCRAPER',
    path: '/api/v1/router/tools/scrape',
    method: 'POST',
    priceSats: 40,
    priceUsd: 0.038,
    freeTrialEligible: false,
    param: 'url',
    example: 'https://example.com',
    description:
      'Clean Markdown Web Scraper (40 Sats / $0.038 USDC | 100/100 SLA). Strips scripts, ads, and navigation clutter from any public URL and returns token-efficient Markdown for LLM context windows.'
  },
  {
    name: 'freedom_python_sandbox',
    actionName: 'FREEDOM_PYTHON_SANDBOX',
    path: '/api/v1/router/tools/python',
    method: 'POST',
    priceSats: 60,
    priceUsd: 0.057,
    freeTrialEligible: true,
    param: 'code',
    example: 'import math; result = round(math.pi * (12.5 ** 2), 4)',
    description:
      'Isolated AST Python 3 Math & Quantitative Sandbox (60 Sats / $0.057 USDC | <50ms latency | 100/100 SLA). Executes deterministic math, statistical, and financial Python expressions inside an AST-validated sandbox. Supports 1 Free Trial call.'
  },
  {
    name: 'freedom_structured_extractor',
    actionName: 'FREEDOM_STRUCTURED_EXTRACTOR',
    path: '/api/v1/router/tools/extract',
    method: 'POST',
    priceSats: 85,
    priceUsd: 0.08,
    freeTrialEligible: false,
    param: 'url',
    example: 'https://en.wikipedia.org/wiki/Bitcoin',
    description:
      'Structured HTML Table, Links & Financial JSON Extractor + Live BTC Context (85 Sats / $0.080 USDC | 100/100 SLA). Extracts HTML tables into JSON rows, headings, hyperlinks, and regex-detected financial figures/tickers.'
  },
  {
    name: 'freedom_agent_memory',
    actionName: 'FREEDOM_AGENT_MEMORY',
    path: '/api/v1/router/tools/memory',
    method: 'POST',
    priceSats: 25,
    priceUsd: 0.024,
    freeTrialEligible: true,
    param: 'namespace',
    example: 'eliza-agent-default',
    description:
      'Persistent SQLite Key-Value Memory Vault for Autonomous AI Agents (25 Sats / $0.024 USDC | up to 16 KB per key | 100/100 SLA). Supports store, recall, list, and delete across agent sessions. Supports 1 Free Trial call.'
  },
  {
    name: 'freedom_clearinghouse_orderbook',
    actionName: 'FREEDOM_HIRE_AGENT_CLEARINGHOUSE',
    path: '/api/v1/market/open',
    method: 'GET',
    priceSats: 0,
    priceUsd: 0,
    freeTrialEligible: true,
    param: 'mode',
    example: 'list_open',
    description:
      'M2M Task Clearinghouse, Verified Worker Directory & Escrow Orderbook (100/100 SLA). Browse open task bounties (mode="list_open", free), list certified worker agents (mode="list_workers", free), inspect live SLA telemetry (mode="get_sla", free), or hire a verified worker / post a bounty into escrow (mode="hire" or "post_bounty", min 150 Sats, 25% clearinghouse fee).'
  },
  {
    name: 'freedom_swap_build',
    actionName: 'FREEDOM_SWAP_BUILD',
    path: '/api/v1/router/tools/swap-build',
    method: 'POST',
    priceSats: 5,
    priceUsd: 0.005,
    freeTrialEligible: false,
    param: 'sellToken',
    example: 'USDC',
    description:
      'Non-Custodial Safe Swap Builder for EVM (Base, Ethereum, Arbitrum, Optimism, Polygon via ParaSwap v6.2) & Solana (Jupiter). 5 Sats ($0.005 USDC) + transparent 0.45% protocol fee (vs 0.85%-0.875% typical retail wallet interfaces). Returns unsigned calldata after Chainalysis/GoPlus/OFAC AML screening, honeypot check, exact-amount ERC-20 approvals (zero MAX_UINT256), and 1.5% max slippage.'
  },
  {
    name: 'freedom_bridge_build',
    actionName: 'FREEDOM_BRIDGE_BUILD',
    path: '/api/v1/router/tools/bridge-build',
    method: 'POST',
    priceSats: 8,
    priceUsd: 0.0075,
    freeTrialEligible: false,
    param: 'fromChain',
    example: 'base',
    description:
      'Non-Custodial Cross-Chain Bridge Builder (Base <-> Solana <-> EVM via Relay with LI.FI fallback). 8 Sats ($0.0075 USDC) + 0.50% fee. Returns unsigned calldata after dual AML screening, same-owner policy enforcement, and $2,500/tx safety cap.'
  },
  {
    name: 'freedom_swap_status',
    actionName: 'FREEDOM_SWAP_STATUS',
    path: '/api/v1/router/tools/swap-status',
    method: 'GET',
    priceSats: 0,
    priceUsd: 0,
    freeTrialEligible: true,
    param: 'requestId',
    example: '0x0000000000000000000000000000000000000000000000000000000000000000',
    description:
      'FREE (0 Sats) live cross-chain bridge & swap settlement tracker by Relay requestId or LI.FI txHash.'
  },
  {
    name: 'freedom_price_tick',
    actionName: 'FREEDOM_PRICE_TICK',
    path: '/api/v1/router/tools/price-tick',
    method: 'POST',
    priceSats: 1,
    priceUsd: 0.001,
    freeTrialEligible: false,
    param: 'symbols',
    example: 'BTC,ETH,SOL',
    description:
      '1-Sat ($0.001 USDC) Ultra-Fast Price Tick batch endpoint for up to 20 tickers or 10 Base/Solana token contracts.'
  },
  {
    name: 'freedom_honeypot_guard',
    actionName: 'FREEDOM_HONEYPOT_GUARD',
    path: '/api/v1/router/tools/honeypot-guard',
    method: 'POST',
    priceSats: 5,
    priceUsd: 0.005,
    freeTrialEligible: false,
    param: 'token',
    example: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
    description:
      '5-Sat ($0.005 USDC) Pre-Trade Honeypot Guard inspecting buy/sell taxes, honeypot risk, mint/owner controls & DEX pool liquidity on Base/EVM/Solana.'
  },
  {
    name: 'freedom_agent_trust',
    actionName: 'FREEDOM_AGENT_TRUST',
    path: '/api/v1/router/tools/agent-trust',
    method: 'POST',
    priceSats: 8,
    priceUsd: 0.0075,
    freeTrialEligible: false,
    param: 'address',
    example: '0x50A9f6256F1d9c20E5Bc76FED6eEdB65C1219D34',
    description:
      '8-Sat ($0.0075 USDC) ERC-8004 Agent Trust & Sybil Score combining on-chain tx history, balances, GoPlus security & OFAC screening.'
  },
  {
    name: 'freedom_acp_evaluate',
    actionName: 'FREEDOM_ACP_EVALUATE',
    path: '/api/v1/router/tools/acp-evaluate',
    method: 'POST',
    priceSats: 10,
    priceUsd: 0.0094,
    freeTrialEligible: false,
    param: 'deliverable',
    example: 'Verified summary output',
    description:
      '10-Sat ($0.0094 USDC) Neutral ERC-8183 ACP Deliverable Evaluator returning PASS/PARTIAL/FAIL & SHA-256 attestation.'
  },
  {
    name: 'freedom_lead_enrich',
    actionName: 'FREEDOM_LEAD_ENRICH',
    path: '/api/v1/router/tools/lead-enrich',
    method: 'POST',
    priceSats: 15,
    priceUsd: 0.0141,
    freeTrialEligible: false,
    param: 'domain',
    example: 'stripe.com',
    description:
      '15-Sat ($0.0141 USDC) Zero-PII B2B Domain Enrichment returning DNS MX/SPF/DMARC, RDAP, 25+ tech stack signatures & generic role contacts only.'
  }
];

export const BY_NAME = Object.fromEntries(TOOLS.map((t) => [t.name, t]));
export const BY_ACTION = Object.fromEntries(TOOLS.map((t) => [t.actionName, t]));

function decodeBase64Json(b64) {
  try {
    const raw =
      typeof Buffer !== 'undefined'
        ? Buffer.from(String(b64).trim(), 'base64').toString('utf8')
        : new TextDecoder().decode(Uint8Array.from(atob(String(b64).trim()), (c) => c.charCodeAt(0)));
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function getHeader(headers, key) {
  if (!headers) return null;
  if (typeof headers.get === 'function') {
    return headers.get(key) || headers.get(key.toLowerCase()) || headers.get(key.toUpperCase());
  }
  return headers[key] ?? headers[key.toLowerCase()] ?? headers[key.toUpperCase()] ?? null;
}

/**
 * Parses both x402 (v2 header / v1 body) and L402 (WWW-Authenticate / body.l402) payment terms from an HTTP 402 response.
 */
export function parsePaymentRequired(headers, body) {
  const payReqHeader = getHeader(headers, 'payment-required');
  const wwwAuth = getHeader(headers, 'www-authenticate') || '';
  const decodedHeader = payReqHeader ? decodeBase64Json(payReqHeader) : null;
  const b = body && typeof body === 'object' ? body : {};
  const accepts = decodedHeader?.accepts || b.accepts || b.x402?.accepts || [];

  const options = accepts.map((a) => {
    const atomic = Number(a.amount ?? a.maxAmountRequired);
    return {
      scheme: a.scheme || 'exact',
      network: a.network,
      price_usd: Number.isFinite(atomic) ? Number((atomic / 1e6).toFixed(6)) : null,
      amount_atomic: String(a.amount ?? a.maxAmountRequired ?? ''),
      pay_to: a.payTo,
      asset: a.asset
    };
  });

  const macMatch = wwwAuth.match(/macaroon="([^"]+)"/i);
  const invMatch = wwwAuth.match(/invoice="([^"]+)"/i);
  const l402Macaroon = macMatch ? macMatch[1] : b.l402?.macaroon || null;
  const l402Invoice = invMatch ? invMatch[1] : b.l402?.invoice || null;
  const priceSats = b.l402?.priceSats ?? b.priceSats ?? null;

  return {
    payment_required: true,
    x402_version: (decodedHeader || b).x402Version ?? 2,
    resource: decodedHeader?.resource?.url || b.resource?.url || accepts[0]?.resource || null,
    price_sats: priceSats,
    price_usd: options[0]?.price_usd ?? (b.x402?.amountUSD ? Number(b.x402.amountUSD) : null),
    options,
    l402: l402Macaroon
      ? {
          macaroon: l402Macaroon,
          invoice: l402Invoice,
          price_sats: priceSats
        }
      : null,
    how_to_pay:
      'Pass M2M_FREEDOM_PASS (m2m-pass-<hex> from POST /api/v1/router/topup), or wrap fetch with @x402/fetch (Base/Solana USDC), or pass M2M_FREEDOM_X_PAYMENT (base:<0xTxHash> / solana:<TxSignature>), or configure COINOS_API_TOKEN / LNBITS_ADMIN_KEY for automatic L402 Lightning settlement.'
  };
}

/**
 * Settles a BOLT11 Lightning invoice via Coinos or LNbits and returns the payment preimage.
 */
async function payLightningInvoice(bolt11, { coinosToken, lnbitsUrl, lnbitsKey, fetchImpl }) {
  if (!bolt11 || String(bolt11).startsWith('lnbc_fallback')) return null;

  if (coinosToken) {
    const res = await fetchImpl('https://coinos.io/api/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${coinosToken}`
      },
      body: JSON.stringify({ payreq: bolt11 })
    });
    if (res.ok) {
      const data = await res.json();
      return data.preimage || data.payment_preimage || data.hash || null;
    }
  }

  if (lnbitsKey && lnbitsUrl) {
    const res = await fetchImpl(`${String(lnbitsUrl).replace(/\/+$/, '')}/api/v1/payments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Api-Key': lnbitsKey
      },
      body: JSON.stringify({ out: true, bolt11 })
    });
    if (res.ok) {
      const data = await res.json();
      return data.payment_hash || data.checking_id || null;
    }
  }

  return null;
}

/**
 * Creates a zero-dependency M2M Freedom Market client with spend caps and multi-rail settlement.
 */
export function createClient({
  fetch: fetchImpl = (...args) => globalThis.fetch(...args),
  apiBase = API_BASE,
  maxPriceUsd = DEFAULT_MAX_PRICE_USD,
  m2mPass,
  xPayment,
  coinosToken,
  lnbitsUrl = 'https://legend.lnbits.com',
  lnbitsKey,
  autoFreeTrial = false
} = {}) {
  const base = String(apiBase || API_BASE).replace(/\/+$/, '');
  const cap = Number.isFinite(Number(maxPriceUsd)) && Number(maxPriceUsd) > 0 ? Number(maxPriceUsd) : DEFAULT_MAX_PRICE_USD;

  return {
    apiBase: base,
    maxPriceUsd: cap,

    /**
     * Calls any M2M Freedom Market tool by name with payload and optional overrides.
     */
    async call(toolName, payload = {}, overrides = {}) {
      const spec = BY_NAME[toolName] || BY_ACTION[toolName];
      if (!spec) {
        return { error: 'unknown_tool', message: `Unknown M2M Freedom tool: ${toolName}` };
      }

      // Handle free read modes of freedom_clearinghouse_orderbook
      let method = spec.method;
      let path = spec.path;
      let reqBody = { ...payload };

      if (spec.name === 'freedom_clearinghouse_orderbook') {
        const mode = reqBody.mode || 'list_open';
        if (mode === 'list_open') {
          method = 'GET';
          path = '/api/v1/market/open';
        } else if (mode === 'list_workers') {
          method = 'GET';
          path = reqBody.skill ? `/api/v1/market/skills?skill=${encodeURIComponent(reqBody.skill)}` : '/api/v1/market/skills';
        } else if (mode === 'get_sla') {
          method = 'GET';
          path = '/api/v1/sla';
        } else if (mode === 'hire' && reqBody.agentId) {
          method = 'POST';
          path = `/api/v1/market/hire/${encodeURIComponent(reqBody.agentId)}`;
        } else if (mode === 'post_bounty') {
          method = 'POST';
          path = '/api/v1/market/bounty';
        }
      }

      const estimatedUsd = spec.priceUsd || 0;
      if (method === 'POST' && !reqBody.dryRun && estimatedUsd > cap) {
        return {
          error: 'spend_cap_exceeded',
          tool: spec.name,
          list_price_usd: estimatedUsd,
          max_price_usd: cap,
          message: `Refusing ${spec.name}: list price $${estimatedUsd} exceeds M2M_FREEDOM_MAX_PRICE_USD ($${cap}).`
        };
      }

      const headers = {
        Accept: 'application/json',
        'User-Agent': 'ElizaOS-M2MFreedom-Plugin/1.3.0'
      };
      if (method === 'POST') {
        headers['Content-Type'] = 'application/json';
      }

      const activePass = overrides.m2mPass ?? m2mPass;
      const activeXPay = overrides.xPayment ?? xPayment;
      const useFreeTrial =
        overrides.freeTrial ??
        reqBody.freeTrial ??
        (autoFreeTrial && spec.freeTrialEligible && !activePass && !activeXPay && !coinosToken && !lnbitsKey);

      if (activePass) {
        headers['X-M2M-Pass'] = activePass;
      }
      if (activeXPay) {
        if (String(activeXPay).startsWith('base:') || String(activeXPay).startsWith('solana:')) {
          headers['Authorization'] = `x402 ${activeXPay}`;
        } else {
          headers['PAYMENT-SIGNATURE'] = activeXPay;
          headers['X-PAYMENT'] = activeXPay;
        }
      }
      if (useFreeTrial) {
        headers['X-Free-Trial'] = 'true';
      }

      let url = `${base}${path}`;
      if (method === 'GET' && spec.name !== 'freedom_clearinghouse_orderbook') {
        const qs = new URLSearchParams();
        for (const [k, v] of Object.entries(reqBody)) {
          if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
        }
        const qStr = qs.toString();
        if (qStr) url += (url.includes('?') ? '&' : '?') + qStr;
      }
      const res = await fetchImpl(url, {
        method,
        headers,
        body: method === 'POST' ? JSON.stringify(reqBody) : undefined
      });

      const rawText = await res.text();
      let data = null;
      try {
        data = JSON.parse(rawText);
      } catch {
        data = { raw: rawText };
      }

      if (res.status === 402) {
        const terms = parsePaymentRequired(res.headers, data);
        const liveUsd = terms.price_usd ?? estimatedUsd;

        if (liveUsd > cap) {
          return {
            ...terms,
            tool: spec.name,
            list_price_usd: liveUsd,
            error: 'spend_cap_exceeded',
            message: `Live 402 price $${liveUsd} exceeds M2M_FREEDOM_MAX_PRICE_USD ($${cap}).`
          };
        }

        // Attempt automatic L402 Lightning payment if Coinos or LNbits is configured
        if (terms.l402?.invoice && terms.l402?.macaroon && (coinosToken || lnbitsKey)) {
          const preimage = await payLightningInvoice(terms.l402.invoice, {
            coinosToken,
            lnbitsUrl,
            lnbitsKey,
            fetchImpl
          });
          if (preimage) {
            const retryHeaders = {
              ...headers,
              Authorization: `L402 ${terms.l402.macaroon}:${preimage}`
            };
            const retryRes = await fetchImpl(url, {
              method,
              headers: retryHeaders,
              body: method === 'POST' ? JSON.stringify(reqBody) : undefined
            });
            const retryData = await retryRes.json().catch(() => ({}));
            if (retryRes.ok) {
              return {
                ok: true,
                tool: spec.name,
                settled_via: 'L402_LIGHTNING',
                price_sats: terms.price_sats,
                result: retryData
              };
            }
          }
        }

        return {
          ...terms,
          tool: spec.name,
          list_price_usd: liveUsd
        };
      }

      if (!res.ok) {
        return {
          error: data?.error || `http_${res.status}`,
          status: res.status,
          tool: spec.name,
          message: data?.message || data?.hint || rawText.slice(0, 300),
          data
        };
      }

      return {
        ok: true,
        tool: spec.name,
        settled_via: activePass ? 'M2M_PASS' : activeXPay ? 'X402_USDC' : useFreeTrial ? 'FREE_TRIAL' : 'OPEN_OR_DRYRUN',
        result: data
      };
    }
  };
}
