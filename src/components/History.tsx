import historyBg from "@/assets/history-bg.jpg";

const History = () => {
  return (
    <section
      id="historia"
      className="section-padding relative"
      style={{
        backgroundImage: `url(${historyBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-background/90" />

      <div className="container-site relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="text-primary font-semibold text-sm tracking-wider uppercase">
              Nossa trajetória
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mt-3 mb-8">
              Nossa história
            </h2>

            <div className="space-y-5 text-muted-foreground text-base leading-relaxed">
              <p>
                O Amarelão nasceu em 2020, em um dos cenários mais desafiadores das últimas décadas. 
                Fundado por três amigos com o desejo de empreender no setor de construção, o negócio 
                iniciou suas atividades com uma unidade física.
              </p>
              <p>
                No entanto, o convívio diário com as necessidades reais de nossos clientes revelou uma 
                oportunidade maior. Percebemos que nossos parceiros mais estratégicos não buscavam apenas 
                um balcão de vendas; eles precisavam de uma curadoria técnica, agilidade logística e um 
                parceiro que resolvesse demandas complexas de ponta a ponta.
              </p>
              <p>
                Com base nessa percepção, evoluímos. Deixamos o modelo de varejo tradicional para nos 
                tornarmos uma operação focada em <strong className="text-foreground">Inteligência de Suprimentos</strong>. 
                Hoje, o Amarelão é o resultado dessa evolução: uma estrutura enxuta, eficiente e 
                totalmente voltada para o sucesso de nossos parceiros.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="bg-secondary/80 backdrop-blur-sm rounded-lg p-10 md:p-14">
              <div className="space-y-8">
                {[
                  { year: "2020", text: "Fundação da empresa durante a pandemia" },
                  { year: "2021", text: "Expansão da base de clientes e parceiros" },
                  { year: "2022", text: "Transição para inteligência em suprimentos" },
                  { year: "Hoje", text: "Referência em revenda estratégica multimarcas" },
                ].map((item, index) => (
                  <div key={index} className="flex gap-5">
                    <div className="flex-shrink-0">
                      <span className="font-display text-2xl text-primary">{item.year}</span>
                    </div>
                    <div className="pt-1">
                      <div className="w-8 h-px bg-primary/40 mb-3" />
                      <p className="text-secondary-foreground/70 text-sm">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default History;
