import { NextResponse } from "next/server";
import { sendLeadNotification } from "@/libs/resend";
import { escapeHtml } from "@/libs/escapeHtml";
import { sendMetaLead } from "@/libs/metaCapi";

// This route is used to send client information via email
// The API call is initiated by the ClientForm component
export async function POST(req) {
  try {
    const body = await req.json();

    // Validate required fields (empresa, cargo y tamaño son opcionales en el form)
    const requiredFields = ['name', 'email', 'phone'];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json({ error: `${field} is required` }, { status: 400 });
      }
    }

    // Format investment capability if provided
    const canInvestText = body.canInvest 
      ? (body.canInvest === 'yes' ? '✅ Sí, puede invertir' : '❌ No puede invertir')
      : null;

    // Origen del lead (UTM / gclid / fbclid) para saber qué campaña lo trajo
    const attr = body.attribution || {};
    const touch = attr.last || attr.first || null;
    const fmtTouch = (t) =>
      t
        ? [t.utm_source, t.utm_medium, t.utm_campaign, t.utm_content]
            .filter(Boolean)
            .join(" / ") + (t.gclid ? " (gclid)" : "") + (t.fbclid ? " (fbclid)" : "")
        : "";
    const origenText = touch ? fmtTouch(touch) : "Directo / orgánico (sin parámetros de campaña)";
    const primerToque = attr.first && attr.last && attr.first.at !== attr.last.at ? fmtTouch(attr.first) : "";

    // Conversions API de Meta (solo si META_CAPI_TOKEN está configurado)
    await sendMetaLead({
      eventId: body.eventId,
      email: body.email,
      phone: body.phone,
      name: body.name,
      interest: body.interest,
      attribution: attr,
      ip: (req.headers.get("x-forwarded-for") || "").split(",")[0].trim(),
      userAgent: req.headers.get("user-agent") || "",
    });

    // Send notification email to all recipients in LEADS_FORWARD
    await sendLeadNotification({
      subject: `Nuevo Lead${body.companyName ? ` - ${escapeHtml(body.companyName)}` : ''}${body.interest ? ` (${escapeHtml(body.interest)})` : ''}${body.canInvest === 'no' ? ' ⚠️ Sin presupuesto' : ''}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #039695;">Nuevo Lead Recibido</h2>
          ${body.canInvest === 'no' ? '<p style="background-color: #fef3c7; color: #92400e; padding: 10px; border-radius: 4px;"><strong>⚠️ Este lead indicó que NO puede invertir desde USD 10.000</strong></p>' : ''}
          ${body.canInvest === 'yes' ? '<p style="background-color: #d1fae5; color: #065f46; padding: 10px; border-radius: 4px;"><strong>✅ Este lead indicó que SÍ puede invertir desde USD 10.000</strong></p>' : ''}
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px;">
            <p style="background-color: #e0f2f1; color: #00695c; padding: 8px 10px; border-radius: 4px;"><strong>Servicio de interés:</strong> ${escapeHtml(body.interest) || 'No especificado'}</p>
            <p><strong>Nombre:</strong> ${escapeHtml(body.name)}</p>
            <p><strong>Email:</strong> <a href="mailto:${escapeHtml(body.email)}">${escapeHtml(body.email)}</a></p>
            <p><strong>Teléfono:</strong> ${escapeHtml(body.phone) || 'No proporcionado'}</p>
            <p><strong>Empresa:</strong> ${escapeHtml(body.companyName)}</p>
            <p><strong>Cargo:</strong> ${escapeHtml(body.role) || 'No proporcionado'}</p>
            <p><strong>Tamaño de Empresa:</strong> ${escapeHtml(body.companySize) || 'No proporcionado'}</p>
            <p><strong>Sitio Web:</strong> ${escapeHtml(body.website) || 'No proporcionado'}</p>
            <p><strong>Información Adicional:</strong> ${escapeHtml(body.additionalInfo) || 'No proporcionado'}</p>
            ${canInvestText ? `<p><strong>Capacidad de Inversión (desde USD 10.000):</strong> ${canInvestText}</p>` : ''}
            <p><strong>Origen:</strong> ${escapeHtml(origenText)}</p>
            ${body.origen ? `<p><strong>Página de origen:</strong> ${escapeHtml(String(body.origen).slice(0, 80))}</p>` : ''}
            ${primerToque ? `<p><strong>Primer contacto:</strong> ${escapeHtml(primerToque)}</p>` : ''}
            <p><strong>Fecha:</strong> ${new Date().toLocaleString('es-CL', { timeZone: 'America/Santiago' })}</p>
          </div>
        </div>
      `,
      replyTo: body.email,
    });

    return NextResponse.json({
      message: "Information sent successfully",
    });

  } catch (error) {
    console.error('Error sending lead notification:', error);
    return NextResponse.json({ error: "Failed to send information" }, { status: 500 });
  }
}
