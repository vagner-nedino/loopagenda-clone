import './sgmentos.css'
import { useBotaoAtivo } from './useBotaoAtivo'

export function segmentos(){
     const { ativo, selecionarBotao } = useBotaoAtivo(1);
    return(
         <section className="segmentospai">
        <section className="segmentos">
            <div className="segmentocp">
                <div className="negocio">
            <i className="fa-solid fa-store"></i>
            <span>Para o seu tipo de negócio</span>
                </div>
                <div className="tituloseg">
                    <h2>Feito para o jeito que o seu negócio funciona.</h2>
                    <p>Escolha o seu segmento e veja o que muda no seu dia. A sua página já nasce
                         com os serviços mais comuns — é só ajustar.</p>
                </div> 
                      <div className="escolhersegmento">
                <div className="conteudoescolher">
                    <button className={ativo === 1 ? 'ativadoc btn-1' : 'btn-1'} onClick={() => selecionarBotao(1)} ><i className="fa-solid fa-eye"></i>Lash e sobrancelha</button>
                    <button className={ativo === 2 ? 'ativadoc btn-2' : 'btn-2'} onClick={() => selecionarBotao(2)}><i className="fa-solid fa-paintbrush"></i>Salão</button>
                    <button className={ativo === 3 ? 'ativadoc btn-3' : 'btn-3'} onClick={() => selecionarBotao(3)}><i className="fa-solid fa-hand"></i>Unhas</button>
                    <button className={ativo === 4 ? 'ativadoc btn-4' : 'btn-4'} onClick={() => selecionarBotao(4)}><i className="fa-solid fa-fan"></i>Estetica</button>
                    <button className={ativo === 5 ? 'ativadoc btn-5' : 'btn-5'} onClick={() => selecionarBotao(5)}><i className="fa-solid fa-scissors"></i>Barbearia</button>
                    <button className={ativo === 6 ? 'ativadoc btn-6' : 'btn-6'} onClick={() => selecionarBotao(6)}><i className="fa-regular fa-user"></i>Independente</button>
                    <button className={ativo === 7 ? 'ativadoc btn-7' : 'btn-7'} onClick={() => selecionarBotao(7)}><i className="fa-solid fa-clock"></i>Outros</button>
                </div>
            </div>
            
            </div>
      
            <div className="lashsobramcelhapai">
            <div className="lashesquerda">
                <div className="topolash">
                <p className='titulotopolash'><i className="fa-solid fa-eye"></i>Lash e sobrancelhas</p>
                <h3>
                    Procedimento de 2 horas 
                   
                </h3>
                 <span>com horário garantido.</span>
                 <p className="segundop">Uma falta num volume russo é meia manhã perdida — e ninguém da lista de espera ficou sabendo da vaga.</p>
                </div>
                <ul className="centrolash">
                    <div className="centrolashconteudo">
                    <li>
                        <i className="fa-solid fa-wallet"></i>
                    </li>
                    <div className="conteudocentrolash cinicio">
                    <p>Sinal no PIX ao agendar</p>
                    <p>Você decide se o sinal fica com você quando alguém cancela.</p>
                    </div>
                    </div>
                     <div className="centrolashconteudo">
                    <li>
                        <i className="fa-solid fa-clock-rotate-left"></i>
                    </li>
                    <div className="conteudocentrolash cmeio">
                    <p>Lista de espera inteligente</p>
                    <p>Chamada automática no WhatsApp</p>
                    </div>
                    </div>
                     <div className="centrolashconteudo">
                    <li>
                        <i className="fa-solid fa-bell"></i>
                    </li>
                    <div className="conteudocentrolash cfim">
                    <p>Foco nos Lembretes</p>
                    <p>Confirmação automática antes do atendimento</p>
                    </div>
                    </div>
                </ul>
            </div>
            <div className="lashdireita"></div>
         </div>
         
            
        </section>
        </section>
    )
}
export default segmentos