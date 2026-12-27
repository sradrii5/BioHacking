import { getDictionary } from '@/lib/dictionaries';
import { LegalLayout } from '@/components/LegalLayout';

export async function generateMetadata({ params }: { params: Promise<{ lang: 'en' | 'es' }> }) {
  const { lang } = await params;
  return {
    title: lang === 'es'
      ? 'Política de Privacidad | Biohacker Age'
      : 'Privacy Policy | Biohacker Age',
    description: lang === 'es'
      ? 'Información sobre cómo recopilamos, usamos y protegemos sus datos personales en Biohacker Age.'
      : 'Information on how we collect, use and protect your personal data at Biohacker Age.',
  };
}

export default async function PrivacyPage({ params }: { params: Promise<{ lang: 'en' | 'es' }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <LegalLayout title={dict.legal.privacy_title} lang={lang} dict={dict}>
      {lang === 'es' ? (
        <>
          <p>Última actualización: 27 de diciembre de 2026</p>

          <h2>1. Responsable del Tratamiento</h2>
          <p>
            El responsable del tratamiento de los datos personales recogidos en este sitio web es
            <strong> Biohacker Age</strong>, accesible en <strong>www.biohackerage.com</strong>.
            Para cualquier consulta relacionada con la privacidad, puede contactarnos en:{' '}
            <strong>privacy@biohackerage.com</strong>.
          </p>

          <h2>2. Datos que Recopilamos</h2>
          <ul>
            <li><strong>Newsletter:</strong> su dirección de correo electrónico y el idioma elegido.</li>
            <li><strong>Formulario de contacto:</strong> nombre, correo electrónico, asunto y mensaje.</li>
            <li><strong>Datos técnicos:</strong> dirección IP y datos de la petición, que nuestro proveedor de alojamiento trata para servir la web y protegerla. Al usar los formularios de newsletter o contacto guardamos además su IP para limitar abusos.</li>
          </ul>

          <h2>3. Finalidad del Tratamiento</h2>
          <ul>
            <li>Enviar la newsletter que usted ha solicitado.</li>
            <li>Responder a las consultas del formulario de contacto.</li>
            <li>Mantener la web segura y evitar usos abusivos.</li>
          </ul>

          <h2>4. Base Jurídica del Tratamiento</h2>
          <ul>
            <li><strong>Consentimiento</strong> para el envío de la newsletter y para atender su consulta.</li>
            <li><strong>Interés legítimo</strong> para la seguridad del sitio y la prevención de abusos.</li>
          </ul>

          <h2>5. Cookies</h2>
          <p>Este sitio no utiliza cookies de análisis ni de publicidad. La única cookie propia es la de sesión del panel de administración, que no afecta a los visitantes.</p>
          <p>Algunas imágenes se cargan desde Unsplash, que recibe su dirección IP al servirlas. Los enlaces a tiendas o sitios de terceros (incluidos los de afiliado) se rigen por las políticas de esos sitios.</p>

          <h2>6. Retención de Datos</h2>
          <ul>
            <li><strong>Newsletter:</strong> mientras mantenga la suscripción. Al darse de baja dejamos de enviarle correos y conservamos la dirección marcada como dada de baja. Puede pedir su eliminación completa.</li>
            <li><strong>Contacto:</strong> el tiempo necesario para atender su consulta. Puede pedir su eliminación en cualquier momento.</li>
          </ul>

          <h2>7. Transferencia Internacional de Datos</h2>
          <p>
            Utilizamos como proveedores a Cloudflare (alojamiento y seguridad), Supabase (base de datos) y Resend (envío de correos), que pueden tratar datos fuera del Espacio Económico Europeo bajo sus mecanismos de transferencia, como las Cláusulas Contractuales Tipo o el Marco de Privacidad de Datos UE-EE.UU.
          </p>

          <h2>8. Sus Derechos (RGPD)</h2>
          <p>Si reside en el Espacio Económico Europeo, tiene derecho a:</p>
          <ul>
            <li><strong>Acceso:</strong> solicitar una copia de los datos que conservamos sobre usted.</li>
            <li><strong>Rectificación:</strong> corregir datos inexactos o incompletos.</li>
            <li><strong>Supresión ("derecho al olvido"):</strong> solicitar la eliminación de sus datos.</li>
            <li><strong>Limitación del tratamiento:</strong> solicitar que limitemos el uso de sus datos.</li>
            <li><strong>Portabilidad:</strong> recibir sus datos en un formato estructurado y legible por máquina.</li>
            <li><strong>Oposición:</strong> oponerse al tratamiento basado en interés legítimo.</li>
            <li><strong>Retirada del consentimiento:</strong> en cualquier momento, sin que ello afecte a la licitud del tratamiento previo.</li>
          </ul>
          <p>Para ejercer cualquiera de estos derechos, contacte con nosotros en <strong>privacy@biohackerage.com</strong>. Responderemos en un plazo máximo de 30 días.</p>

          <h2>9. Menores de Edad</h2>
          <p>Este sitio web no está dirigido a menores de 16 años y no recopila intencionadamente datos de menores. Si tiene conocimiento de que un menor nos ha proporcionado información personal, contacte con nosotros para proceder a su eliminación.</p>

          <h2>10. Cambios en esta Política</h2>
          <p>Nos reservamos el derecho de actualizar esta Política de Privacidad. Cualquier cambio significativo será notificado en esta página con la fecha de actualización revisada. Le recomendamos que revise esta página periódicamente.</p>

          <h2>11. Reclamaciones</h2>
          <p>
            Si considera que el tratamiento de sus datos no cumple con la normativa vigente, tiene derecho a presentar una reclamación ante la autoridad de control competente. En España, esta es la <strong>Agencia Española de Protección de Datos (AEPD)</strong>, en <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">www.aepd.es</a>.
          </p>
        </>
      ) : (
        <>
          <p>Last updated: December 27, 2026</p>

          <h2>1. Data Controller</h2>
          <p>
            The data controller for personal data collected on this website is <strong>Biohacker Age</strong>,
            accessible at <strong>www.biohackerage.com</strong>. For any privacy-related inquiries,
            you can contact us at: <strong>privacy@biohackerage.com</strong>.
          </p>

          <h2>2. Data We Collect</h2>
          <ul>
            <li><strong>Newsletter:</strong> your email address and chosen language.</li>
            <li><strong>Contact form:</strong> name, email address, subject and message.</li>
            <li><strong>Technical data:</strong> IP address and request data, processed by our hosting provider to serve and protect the site. When you use the newsletter or contact forms we also store your IP to limit abuse.</li>
          </ul>

          <h2>3. Purpose of Processing</h2>
          <ul>
            <li>Send the newsletter you requested.</li>
            <li>Respond to inquiries submitted through the contact form.</li>
            <li>Keep the site secure and prevent abuse.</li>
          </ul>

          <h2>4. Legal Basis for Processing</h2>
          <ul>
            <li><strong>Consent</strong> for newsletter delivery and for handling your inquiry.</li>
            <li><strong>Legitimate interest</strong> for site security and abuse prevention.</li>
          </ul>

          <h2>5. Cookies</h2>
          <p>This site does not use analytics or advertising cookies. Its only first-party cookie is the admin panel session cookie, which does not affect visitors.</p>
          <p>Some images are loaded from Unsplash, which receives your IP address when serving them. Links to third-party stores or sites (including affiliate links) are governed by those sites' policies.</p>

          <h2>6. Data Retention</h2>
          <ul>
            <li><strong>Newsletter:</strong> while you stay subscribed. When you unsubscribe we stop emailing you and keep the address marked as unsubscribed. You can ask us to delete it entirely.</li>
            <li><strong>Contact:</strong> as long as needed to handle your inquiry. You can ask us to delete it at any time.</li>
          </ul>

          <h2>7. International Data Transfers</h2>
          <p>
            Our providers are Cloudflare (hosting and security), Supabase (database) and Resend (email delivery), which may process data outside the European Economic Area under their transfer mechanisms, such as Standard Contractual Clauses or the EU-U.S. Data Privacy Framework.
          </p>

          <h2>8. Your Rights (GDPR)</h2>
          <p>If you reside in the European Economic Area, you have the right to:</p>
          <ul>
            <li><strong>Access:</strong> request a copy of the data we hold about you.</li>
            <li><strong>Rectification:</strong> correct inaccurate or incomplete data.</li>
            <li><strong>Erasure ("right to be forgotten"):</strong> request deletion of your data.</li>
            <li><strong>Restriction of processing:</strong> request that we limit the use of your data.</li>
            <li><strong>Data portability:</strong> receive your data in a structured, machine-readable format.</li>
            <li><strong>Objection:</strong> object to processing based on legitimate interest.</li>
            <li><strong>Withdrawal of consent:</strong> at any time, without affecting the lawfulness of prior processing.</li>
          </ul>
          <p>To exercise any of these rights, contact us at <strong>privacy@biohackerage.com</strong>. We will respond within 30 days.</p>

          <h2>9. Minors</h2>
          <p>This website is not directed at individuals under 16 years of age and does not intentionally collect data from minors. If you become aware that a minor has provided us with personal information, please contact us for deletion.</p>

          <h2>10. Changes to This Policy</h2>
          <p>We reserve the right to update this Privacy Policy. Any significant changes will be announced on this page with a revised update date. We recommend you review this page periodically.</p>

          <h2>11. Complaints</h2>
          <p>
            If you believe the processing of your data does not comply with applicable law, you have the right to lodge a complaint with the competent supervisory authority in your country of residence.
          </p>
        </>
      )}
    </LegalLayout>
  );
}
