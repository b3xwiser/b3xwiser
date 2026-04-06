import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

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
    } = body;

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
