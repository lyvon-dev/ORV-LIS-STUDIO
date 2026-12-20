import { createFileRoute, Link } from "@tanstack/react-router";

import { LegalPage, LegalSection } from "@/components/site/Legal";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { SITE } from "@/config/site";
import { MESSAGES } from "@/lib/whatsapp";

const TITLE = "Termos de Uso | ORVÉLIS STUDIO";
const DESCRIPTION =
  "Condições de uso do site e do serviço de criação de fotografias artísticas com inteligência artificial da ORVÉLIS STUDIO.";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage title="Termos de Uso" updated="19 de dezembro de 2026">
      <LegalSection title="1. Descrição do serviço">
        <p>
          A <strong>ORVÉLIS STUDIO</strong> cria fotografias artísticas personalizadas a partir das
          ideias, descrições e referências enviadas pelo cliente. Este site apresenta as coleções,
          os preços e o canal de solicitação de orçamento.
        </p>
      </LegalSection>

      <LegalSection title="2. Natureza digital das criações">
        <p>
          O serviço é totalmente digital. Não há sessão fotográfica presencial, deslocamento de
          equipe nem entrega de material impresso, salvo se combinado de outra forma no
          atendimento.
        </p>
      </LegalSection>

      <LegalSection title="3. Utilização de inteligência artificial">
        <p>
          As imagens são criadas com ferramentas de inteligência artificial, sob direção artística
          do estúdio. O resultado é uma interpretação artística do pedido e pode apresentar
          diferenças em relação às referências enviadas.
        </p>
        <p>
          As fotografias exibidas neste site são exemplos artísticos criados com inteligência
          artificial e não retratam clientes.
        </p>
      </LegalSection>

      <LegalSection title="4. Preços e condições">
        <p>
          Os valores divulgados no site servem como referência. Valores, quantidades, prazos,
          formas de pagamento e demais condições são confirmados no atendimento, antes da
          contratação.
        </p>
      </LegalSection>

      <LegalSection title="5. Formas de solicitação">
        <p>
          Os pedidos são feitos pelo WhatsApp, a partir dos botões do site ou do formulário de
          orçamento. O site apenas prepara a mensagem: o pedido só é recebido pelo estúdio depois
          que o cliente a envia no WhatsApp. O envio de um pedido não representa contratação.
        </p>
      </LegalSection>

      <LegalSection title="6. Entrega digital">
        <p>
          O material é entregue em formato digital, pelo canal e no prazo combinados no
          atendimento, conforme o pacote contratado.
        </p>
      </LegalSection>

      <LegalSection title="7. Alterações e revisões">
        <p>
          As possibilidades de ajuste nas imagens são combinadas no atendimento, antes da
          contratação, de acordo com cada pedido.
        </p>
      </LegalSection>

      <LegalSection title="8. Direitos autorais e uso das imagens">
        <p>
          As condições de uso das imagens entregues são informadas no atendimento. O cliente
          declara ter o direito de usar as fotografias e referências que enviar, e a autorização
          das pessoas retratadas nelas.
        </p>
        <p>
          A identidade visual, os textos e as imagens deste site pertencem à ORVÉLIS STUDIO e não
          podem ser reproduzidos sem autorização.
        </p>
      </LegalSection>

      <LegalSection title="9. Limitações técnicas">
        <p>
          Ferramentas de inteligência artificial têm limitações: nem toda ideia pode ser
          reproduzida com exatidão, e semelhança com pessoas, lugares ou objetos reais não é
          garantida. O estúdio informa no atendimento quando um pedido não puder ser realizado.
        </p>
      </LegalSection>

      <LegalSection title="10. Responsabilidades das partes">
        <ul>
          <li>
            <strong>Cliente:</strong> fornecer informações verdadeiras, enviar apenas conteúdo que
            tenha o direito de usar e não solicitar imagens ilegais, ofensivas ou que violem
            direitos de terceiros.
          </li>
          <li>
            <strong>ORVÉLIS STUDIO:</strong> atender com transparência, confirmar as condições
            antes da contratação e usar o material recebido apenas para realizar o pedido.
          </li>
        </ul>
        <p>O estúdio pode recusar pedidos que contrariem estes termos ou a legislação.</p>
      </LegalSection>

      <LegalSection title="11. Privacidade">
        <p>
          O tratamento de dados pessoais está descrito na{" "}
          <Link to="/privacidade">Política de Privacidade</Link>.
        </p>
      </LegalSection>

      <LegalSection title="12. Canais de contato">
        <p>
          Dúvidas sobre estes termos podem ser enviadas pelo WhatsApp{" "}
          <WhatsAppLink message={MESSAGES.question}>{SITE.whatsappDisplay}</WhatsAppLink>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
