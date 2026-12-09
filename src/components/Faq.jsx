import FaqLiquidAccordion from './ui/faq-liquid-accordion.jsx';

const FAQ = [
  ['Como finalizo minha compra?', 'Adicione os produtos à sacola e toque em “Finalizar pelo WhatsApp”. A conversa abre com seu pedido escrito, com itens, variações, quantidades e subtotal. É só enviar.'],
  ['Preciso criar conta?', 'Não. A sacola fica guardada no seu navegador, e seus dados só são usados na conversa do pedido.'],
  ['Quais formas de pagamento vocês aceitam?', 'Pix, cartão de crédito em até 3x sem juros e link de pagamento. Tudo é combinado no WhatsApp depois que você envia o pedido.'],
  ['A embalagem é mesmo discreta?', 'Sim. Enviamos em caixa parda, sem logo e com remetente neutro. Nem o carteiro sabe o que é.'],
  ['Posso trocar um produto?', 'Por higiene, brinquedos e cosméticos só são trocados em caso de defeito. Lingerie sem uso, com etiqueta e lacre de proteção, pode ser trocada em até 7 dias.']
];

/* Dúvidas sobre o mesmo vinho de "Como funciona a compra" e do rodapé: as três seções leem como um fundo só.
   A luz amaranto é uma elipse que some antes das bordas da seção, para não marcar divisão. */
export default function Faq() {
  return (
    <section
      id="duvidas"
      className="band bg-wine text-alabaster bg-[radial-gradient(55%_45%_at_18%_45%,rgba(114,0,38,0.45),transparent_70%),radial-gradient(45%_40%_at_85%_60%,rgba(203,128,125,0.10),transparent_70%)]"
    >
      <div className="sec-head">
        <h2 className="text-alabaster">Dúvidas frequentes</h2>
        <p className="text-dusty-light/80">Não achou sua resposta? Chame no WhatsApp, respondemos em horário comercial.</p>
      </div>
      <FaqLiquidAccordion items={FAQ} className="mx-auto w-full max-w-[960px]" />
    </section>
  );
}
