import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";
import { z } from 'npm:zod@3.25.76';
import { intakeLabel } from '../_shared/business-trust-fields.ts';

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const notionApiKey = Deno.env.get("NOTION_API_KEY");
    let notionDatabaseId = Deno.env.get("NOTION_CRM_DATABASE_ID") || "";
    // Strip URL prefix if the value was stored as a full Notion URL
    const uuidMatch = notionDatabaseId.match(/([a-f0-9]{32}|[a-f0-9-]{36})/);
    if (uuidMatch) notionDatabaseId = uuidMatch[1];

    if (!notionApiKey || !notionDatabaseId) {
      console.warn("Notion not configured — skipping CRM sync");
      return new Response(
        JSON.stringify({ skipped: true, reason: "Notion not configured" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const body = await req.json();
    const id = z.string().uuid().parse(body.submissionId);
    const url = Deno.env.get('SUPABASE_URL');
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!url || !serviceKey) throw new Error('Service unavailable');
    const db = createClient(url, serviceKey);
    const { data: row, error: readError } = await db.from('intake_submissions').select('*').eq('id', id).single();
    if (readError || !row) throw new Error('Submission not found');
    const r = row.form_responses || {};
    const mapped = { submissionId: id, clientName: row.client_name, clientEmail: row.client_email, clientPhone: row.client_phone, stateOfResidence: row.client_state, netWorth: row.client_net_worth_range, maritalStatus: row.client_marital_status, referringAdvisorName: row.referring_advisor_name, referringAdvisorEmail: row.referring_advisor_email };
    const {
      submissionId,
      clientName,
      clientEmail,
      clientPhone,
      stateOfResidence,
      netWorth,
      maritalStatus,
      referringAdvisorName,
      referringAdvisorEmail,
    } = mapped;

    // Create a page in the Notion CRM database
    const notionRes = await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${notionApiKey}`,
        "Content-Type": "application/json",
        "Notion-Version": "2022-06-28",
      },
      body: JSON.stringify({
        parent: { database_id: notionDatabaseId },
        children: r.intakeType === 'business_trust' ? [{ object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Intake Type: ${intakeLabel(r.intakeType)}\nPurpose: ${String(r.purposeSummary || '').slice(0, 1500)}\nTiming: ${String(r.timing || '')}` } }] } }] : [],
        properties: {
          Name: { title: [{ text: { content: clientName || "Unknown" } }] },
          Email: { email: clientEmail || null },
          Phone: { phone_number: clientPhone || null },
          State: { rich_text: [{ text: { content: stateOfResidence || "" } }] },
          "Net Worth": { select: netWorth ? { name: netWorth } : null },
          "Marital Status": {
            select: maritalStatus ? { name: maritalStatus } : null,
          },
          "Referring Advisor": {
            rich_text: [
              {
                text: {
                  content: referringAdvisorName
                    ? `${referringAdvisorName}${referringAdvisorEmail ? ` (${referringAdvisorEmail})` : ""}`
                    : "",
                },
              },
            ],
          },
          Status: { select: { name: "New Lead" } },
          "Submission ID": {
            rich_text: [{ text: { content: submissionId || "" } }],
          },
        },
      }),
    });

    if (!notionRes.ok) {
      const errBody = await notionRes.text();
      console.error("Notion API error:", notionRes.status, errBody);
      return new Response(
        JSON.stringify({ error: "Notion sync failed", details: errBody }),
        {
          status: 502,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const result = await notionRes.json();
    console.log("Notion CRM entry created:", result.id);

    return new Response(JSON.stringify({ success: true, notionPageId: result.id }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("sync-notion-crm error:", err);
    return new Response(
      JSON.stringify({ error: (err as Error).message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
