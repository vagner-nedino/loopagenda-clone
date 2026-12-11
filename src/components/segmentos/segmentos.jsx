import './sgmentos.css'

export function segmentos(){
    return(
         <section class="segmentospai">
        <section class="segmentos">
            <div class="segmentocp">
                <div class="negocio">
            <i class="fa-solid fa-store"></i>
            <span>Para o seu tipo de negócio</span>
                </div>
                <div class="tituloseg">
                    <h2>Feito para o jeito que o seu negócio funciona.</h2>
                    <p>Escolha o seu segmento e veja o que muda no seu dia. A sua página já nasce
                         com os serviços mais comuns — é só ajustar.</p>
                </div> 
                      <div class="escolhersegmento">
                <div class="conteudoescolher">
                    <button class="ativadoc btn-1" ><i class="fa-solid fa-eye"></i>Lash e sobrancelha</button>
                    <button class="btn-2"><i class="fa-solid fa-paintbrush"></i>Salão</button>
                    <button class="btn-3"><i class="fa-solid fa-hand"></i>Unhas</button>
                    <button class="btn-4"><i class="fa-solid fa-fan"></i>Estetica</button>
                    <button class="btn-5"><i class="fa-solid fa-scissors"></i>Barbearia</button>
                    <button class="btm-6"><i class="fa-regular fa-user"></i>Independente</button>
                    <button class="btn-7"><i class="fa-solid fa-clock"></i>Outros</button>
                </div>
            </div>
            
            </div>
      
            <div class="lashsobramcelhapai">
            <div class="lashesquerda">
                <div class="topolash">
                <p className='titulotopolash'><i class="fa-solid fa-eye"></i>Lash e sobrancelhas</p>
                <h3>
                    Procedimento de 2 horas 
                   
                </h3>
                 <span>com horário garantido.</span>
                 <p class="segundop">Uma falta num volume russo é meia manhã perdida — e ninguém da lista de espera ficou sabendo da vaga.</p>
                </div>
                <ul class="centrolash">
                    <div className="centrolashconteudo">
                    <li>
                        <i class="fa-solid fa-wallet"></i>
                    </li>
                    <div className="conteudocentrolash cinicio">
                    <p>Sinal no PIX ao agendar</p>
                    <p>Você decide se o sinal fica com você quando alguém cancela.</p>
                    </div>
                    </div>
                     <div className="centrolashconteudo">
                    <li>
                        <i class="fa-solid fa-clock-rotate-left"></i>
                    </li>
                    <div className="conteudocentrolash cmeio">
                    <p>Lista de espera inteligente</p>
                    <p>Chamada automática no WhatsApp</p>
                    </div>
                    </div>
                     <div className="centrolashconteudo">
                    <li>
                        <i class="fa-solid fa-bell"></i>
                    </li>
                    <div className="conteudocentrolash cfim">
                    <p>Foco nos Lembretes</p>
                    <p>Confirmação automática antes do atendimento</p>
                    </div>
                    </div>
                </ul>
            </div>
            <div class="lashdireita"></div>
         </div>
         
            
        </section>
        </section>
    )
}
export default segmentos