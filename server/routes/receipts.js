import { Router } from 'express';
import { Resend } from 'resend';

const router = Router();
const resend = new Resend(process.env.RESEND_API_KEY);

router.post('/send-receipt', async (req, res) => {
  try {
    const { email, name, phone, address, items, subtotal, shipping, total } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email requis' });
    }

    const itemsHtml = items
      .map(
        (item) => `
        <tr>
          <td style="padding: 8px 0; border-bottom: 1px solid #eee;">
            ${item.name} × ${item.qty}
          </td>
          <td style="padding: 8px 0; border-bottom: 1px solid #eee; text-align: right;">
            €${(Number(item.price) * item.qty).toFixed(2)}
          </td>
        </tr>
      `
      )
      .join('');

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1a1a1a;">Merci pour votre commande${name ? `, ${name}` : ''} !</h2>
        <p style="color: #666;">Voici le récapitulatif de votre commande :</p>

        <div style="background: #f8f8f8; padding: 16px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 4px 0;"><strong>Nom :</strong> ${name || '-'}</p>
          <p style="margin: 4px 0;"><strong>Email :</strong> ${email}</p>
          <p style="margin: 4px 0;"><strong>Téléphone :</strong> ${phone || '-'}</p>
          <p style="margin: 4px 0;"><strong>Adresse :</strong> ${address || '-'}</p>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          ${itemsHtml}
          <tr>
            <td style="padding: 8px 0; color: #666;">Sous-total</td>
            <td style="padding: 8px 0; text-align: right;">€${Number(subtotal).toFixed(2)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #666;">Livraison</td>
            <td style="padding: 8px 0; text-align: right;">
              ${Number(shipping) === 0 ? 'Gratuite' : `€${Number(shipping).toFixed(2)}`}
            </td>
          </tr>
          <tr>
            <td style="padding: 12px 0; font-weight: bold; border-top: 2px solid #1a1a1a;">Total</td>
            <td style="padding: 12px 0; text-align: right; font-weight: bold; border-top: 2px solid #1a1a1a;">
              €${Number(total).toFixed(2)}
            </td>
          </tr>
        </table>

        <p style="color: #666; font-size: 14px;">
          Nous vous contacterons bientôt pour confirmer la livraison.
        </p>
        <p style="color: #999; font-size: 12px; margin-top: 40px;">
          PolyPEPT — Premium Peptides
        </p>
      </div>
    `;

    const { data, error } = await resend.emails.send({
      from: 'PolyPEPT <onboarding@resend.dev>',
      to: [email],
      subject: 'Reçu de votre commande PolyPEPT',
      html,
    });

    if (error) {
      console.error('Resend error:', error);
      return res.status(500).json({ message: 'Erreur envoi email', error });
    }

    res.json({ success: true, id: data.id });
  } catch (err) {
    console.error('Receipt error:', err);
    res.status(500).json({ message: err.message });
  }
});

export default router;