const FAQ = [
  ['Como finalizo minha compra?', 'Adicione os produtos à sacola e toque em “Finalizar pelo WhatsApp”. A conversa abre com seu pedido escrito, com itens, variações, quantidades e subtotal. É só enviar.'],
  ['Preciso criar conta?', 'Não. A sacola fica guardada no seu navegador, e seus dados só são usados na conversa do pedido.'],
  ['Quais formas de pagamento vocês aceitam?', 'Pix, cartão de crédito em até 3x sem juros e link de pagamento. Tudo é combinado no WhatsApp depois que você envia o pedido.'],
  ['A embalagem é mesmo discreta?', 'Sim. Enviamos em caixa parda, sem logo e com remetente neutro. Nem o carteiro sabe o que é.'],
  ['Posso trocar um produto?', 'Por higiene, brinquedos e cosméticos só são trocados em caso de defeito. Lingerie sem uso, com etiqueta e lacre de proteção, pode ser trocada em até 7 dias.']
];

export default function Faq() {
  return (
    <section className="band faq" id="duvidas">
      <div className="sec-head">
        <h2>Dúvidas frequentes</h2>
        <p>Não achou sua resposta? Chame no WhatsApp, respondemos em horário comercial.</p>
      </div>
      <div className="faq-list">
        {FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
  );
}
