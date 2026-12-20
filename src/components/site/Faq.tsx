import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = [
  {
    q: "Como funciona a fotografia com inteligência artificial?",
    a: "Você escolhe a categoria, conta a sua ideia e envia as referências. A partir disso, a ORVÉLIS cria as imagens com ferramentas de inteligência artificial e direção artística. É uma criação digital, não uma fotografia feita com câmera.",
  },
  {
    q: "Preciso enviar uma foto minha?",
    a: "Para imagens que representem você ou outras pessoas, sim: pedimos fotografias de referência durante o atendimento pelo WhatsApp. Envie apenas fotos suas ou de pessoas que autorizaram o uso.",
  },
  {
    q: "Posso escolher o cenário?",
    a: "Sim. No pedido de orçamento há um campo para descrever o cenário desejado, e você pode detalhar a ideia no atendimento.",
  },
  {
    q: "Posso escolher a roupa?",
    a: "Sim. Descreva as roupas na sua ideia ou envie referências. O resultado é uma interpretação artística do que foi pedido.",
  },
  {
    q: "Quanto custa cada imagem?",
    a: "A imagem individual custa R$ 9,90. Nos combos, o valor por imagem é menor. Os valores e as condições são confirmados antes da contratação.",
  },
  {
    q: "Existem combos?",
    a: "Sim: combos de 3, 5, 10, 20 e 30 imagens, com os valores na seção Investimento. Para outras quantidades, solicite um orçamento personalizado.",
  },
  {
    q: "Como recebo minhas imagens?",
    a: "A entrega é digital, combinada no atendimento pelo WhatsApp.",
  },
  {
    q: "Qual o prazo de entrega?",
    a: "O prazo depende da quantidade de imagens e do projeto, e é informado no atendimento antes da contratação.",
  },
  {
    q: "Posso solicitar ajustes?",
    a: "As possibilidades de ajuste são combinadas no atendimento, antes da contratação, de acordo com o seu pedido.",
  },
  {
    q: "O ensaio é presencial?",
    a: "Não. O serviço é totalmente digital: não há sessão presencial nem deslocamento. As imagens são criadas com inteligência artificial.",
  },
  {
    q: "Como faço para contratar?",
    a: "Escolha um combo ou preencha o pedido de orçamento. O site abre o WhatsApp com a mensagem pronta; basta revisar e enviar para iniciar o atendimento.",
  },
];

export function Faq() {
  return (
    <Accordion type="single" collapsible className="border-t border-border">
      {FAQ.map((item, i) => (
        <AccordionItem key={item.q} value={`faq-${i}`} className="border-border">
          <AccordionTrigger className="min-h-16 gap-6 py-5 text-left font-display text-xl hover:text-gold hover:no-underline sm:text-2xl [&>svg]:text-gold">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="max-w-3xl pb-6 text-base leading-relaxed text-muted-foreground">
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
