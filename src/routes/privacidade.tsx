import { createFileRoute, Link } from "@tanstack/react-router";

import { LegalPage, LegalSection } from "@/components/site/Legal";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { SITE } from "@/config/site";

const TITLE = "Política de Privacidade | ORVÉLIS STUDIO";
const DESCRIPTION =
  "Saiba quais dados a ORVÉLIS STUDIO solicita no pedido de orçamento, para que são usados e como exercer seus direitos previstos na LGPD.";
const CONTACT_MESSAGE =
  "Olá! Gostaria de falar sobre a privacidade e o tratamento dos meus dados pela ORVÉLIS STUDIO.";

export const Route = createFileRoute("/privacidade")({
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
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage title="Política de Privacidade" updated="19 de dezembro de 2026">
      <LegalSection title="1. Quem somos">
        <p>
          Este site pertence à <strong>ORVÉLIS STUDIO</strong>, estúdio digital de criação de
          fotografias artísticas com inteligência artificial. Esta política explica, de acordo com
          a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD), como os seus dados são
          tratados quando você usa o site e solicita um orçamento.
        </p>
      </LegalSection>

      <LegalSection title="2. Dados solicitados no pedido de orçamento">
        <p>O formulário de orçamento pede as seguintes informações:</p>
        <ul>
          <li>Nome completo;</li>
          <li>Número de WhatsApp com DDD;</li>
          <li>Categoria do ensaio, quantidade de imagens e estilo artístico;</li>
          <li>Cenário desejado, descrição da ideia e observações adicionais.</li>
        </ul>
        <p>
          Evite incluir nos campos de texto dados sensíveis ou informações de terceiros que não
          sejam necessárias para o orçamento.
        </p>
      </LegalSection>

      <LegalSection title="3. Para que usamos esses dados">
        <p>
          O <strong>nome</strong> é usado para identificar você no atendimento. O{" "}
          <strong>telefone</strong> é usado para retornar o contato pelo WhatsApp. As demais
          informações servem exclusivamente para entender o seu pedido e preparar o orçamento.
        </p>
        <p>
          O tratamento ocorre com base no seu consentimento e nos procedimentos preliminares a um
          contrato solicitado por você (art. 7º, I e V, da LGPD). Não usamos esses dados para
          publicidade nem os vendemos a terceiros.
        </p>
      </LegalSection>

      <LegalSection title="4. Como o formulário funciona">
        <p>
          <strong>Este site não mantém banco de dados, não tem cadastro de clientes e não armazena
          as respostas do formulário em servidor.</strong> As informações preenchidas ficam apenas
          no seu navegador enquanto a página está aberta.
        </p>
        <p>
          Quando você toca em “Enviar orçamento pelo WhatsApp”, o site organiza as respostas em
          uma mensagem e abre o WhatsApp com esse texto. A mensagem só é encaminhada à ORVÉLIS
          STUDIO se você decidir enviá-la dentro do WhatsApp.
        </p>
      </LegalSection>

      <LegalSection title="5. WhatsApp">
        <p>
          O WhatsApp é um serviço da Meta e possui termos e política de privacidade próprios. Tudo
          o que você enviar diretamente pelo WhatsApp — mensagens, fotografias de referência e
          outros arquivos — fica sujeito às condições dessa plataforma. Ao abrir o link, o WhatsApp
          recebe o texto da mensagem preenchida.
        </p>
        <p>
          As conversas e os arquivos recebidos pelo estúdio no WhatsApp são usados apenas para o
          atendimento, a criação das imagens solicitadas e a entrega do material.
        </p>
      </LegalSection>

      <LegalSection title="6. Estatísticas de visita">
        <p>
          O site usa a ferramenta de estatísticas da Lovable, plataforma em que está hospedado.
          Essa ferramenta não usa cookies, não guarda nada no seu dispositivo, não mantém endereços
          IP e não identifica visitantes. A Lovable coleta esses dados para nós. A{" "}
          <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">
            política de privacidade da Lovable
          </a>{" "}
          explica como eles são tratados.
        </p>
        <p>
          São registrados: as páginas visitadas, de onde o visitante veio, o país, o navegador, o
          sistema operacional e o tipo de dispositivo, o tempo de permanência, a velocidade de
          carregamento das páginas, erros e os cliques em botões e links. O conteúdo digitado no
          formulário de orçamento não faz parte dessas estatísticas. Os dados detalhados são
          mantidos por 90 dias e os resumos diários, por um ano.
        </p>
        <p>
          Registramos cliques e outras ações de todos os visitantes, exceto quando o navegador
          envia um sinal de Global Privacy Control. Contamos estatísticas básicas de visita para
          todos os visitantes: páginas visitadas, tempo na página, velocidade da página e erros.
          Isso não usa cookies e não identifica você.
        </p>
      </LegalSection>

      <LegalSection title="7. Cookies">
        <p>
          Nosso provedor de hospedagem define um cookie estritamente necessário. Ele garante que
          todas as páginas que você carrega venham da mesma versão do site. Não contém nenhuma
          informação sobre você e expira em até 7 dias.
        </p>
        <p>O site não utiliza cookies de publicidade nem pixels de anúncios.</p>
      </LegalSection>

      <LegalSection title="8. Seus direitos">
        <p>
          A LGPD garante a você, entre outros, o direito de confirmar se tratamos seus dados,
          acessá-los, corrigi-los, pedir a eliminação, obter informações sobre compartilhamento e
          revogar o consentimento a qualquer momento.
        </p>
        <p>
          Para exercer esses direitos ou pedir esclarecimentos, fale com o responsável pelo site
          pelo WhatsApp{" "}
          <WhatsAppLink message={CONTACT_MESSAGE}>{SITE.whatsappDisplay}</WhatsAppLink>.
        </p>
      </LegalSection>

      <LegalSection title="9. Alterações desta política">
        <p>
          Esta política pode ser atualizada para refletir mudanças no site ou no serviço. A data da
          última atualização aparece no topo da página. Veja também os{" "}
          <Link to="/termos">Termos de Uso</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
