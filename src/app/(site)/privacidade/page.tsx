import Link from "next/link";

import { PageIntro } from "@/components/lab/page-intro";
import { SectionHead } from "@/components/lab/section-head";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Política de Privacidade",
  description:
    "Como o CanteroLab trata seus dados: ele não coleta, não rastreia e não vende nada. Veja o que acontece quando você usa o formulário de contato.",
  path: "/privacidade",
});

export default function PrivacyPage() {
  const { links } = siteConfig;
  const email = links.email.replace(/^mailto:/, "");

  return (
    <>
      <PageIntro
        label="LGPD · Lei nº 13.709/2018"
        title="Política de"
        highlight="Privacidade"
        description="O CanteroLab é um blog de estudos. Ele não coleta, não rastreia e não vende dados pessoais — e esta página explica exatamente o que acontece quando você navega por aqui."
      />
      <section className="sec wrap" aria-labelledby="o-resumo">
        <SectionHead id="o-resumo" title="O resumo" />
        <p className="a-lede" style={{ margin: 0 }}>
          Este site não usa cookies, não tem contas de usuário, comentários,
          newsletter nem lista de e-mails. Para saber quais artigos são lidos,
          ele usa o Web Analytics da Vercel, que conta visualizações de página
          de forma agregada, sem cookies e sem identificar visitantes. Não há
          base de dados de visitantes para vazar.
        </p>
      </section>
      <section className="sec wrap" aria-labelledby="formulario">
        <SectionHead id="formulario" title="Formulário de contato" />
        <p className="a-lede" style={{ margin: 0 }}>
          A página de contato não envia nada para nenhum servidor: ao enviar,
          ela abre o seu próprio aplicativo de e-mail com a mensagem pronta
          (nome, e-mail e texto) endereçada a {email}. Ou seja, os dados vão
          do seu e-mail para o e-mail do autor — o site não armazena, não
          transmite e não compartilha essas informações com ninguém.
        </p>
      </section>
      <section className="sec wrap" aria-labelledby="hospedagem">
        <SectionHead id="hospedagem" title="Hospedagem" />
        <p className="a-lede" style={{ margin: 0 }}>
          O site é hospedado na Vercel. Como toda hospedagem, a infraestrutura
          pode gerar registros técnicos de acesso (por exemplo, endereço IP,
          data e hora e páginas acessadas) para segurança e operação do
          serviço, conforme a{" "}
          <a
            href="https://vercel.com/legal/privacy-policy"
            target="_blank"
            rel="noreferrer"
          >
            política de privacidade da Vercel
          </a>
          . O CanteroLab não usa esses registros para identificar visitantes;
          o que ele consulta é apenas a estatística agregada de visualizações
          do Web Analytics (páginas vistas e totais por país e tipo de
          dispositivo, sem dados pessoais).
        </p>
      </section>
      <section className="sec wrap" aria-labelledby="links-externos">
        <SectionHead id="links-externos" title="Links externos" />
        <p className="a-lede" style={{ margin: 0 }}>
          Artigos e rodapé apontam para serviços de terceiros — GitHub,
          LinkedIn, Instagram e as fontes citadas nos textos. Ao clicar, você
          passa a estar sob a política de privacidade de cada serviço.
        </p>
      </section>
      <section className="sec wrap" aria-labelledby="seus-direitos">
        <SectionHead id="seus-direitos" title="Seus direitos (LGPD, art. 18)" />
        <p className="a-lede" style={{ margin: 0 }}>
          Se você enviou uma mensagem pelo contato, pode pedir a confirmação
          da existência do tratamento, o acesso, a correção, a anonimização, o
          bloqueio ou a eliminação dos seus dados pessoais. Basta escrever
          para{" "}
          <Link href={links.email}>{email}</Link> informando o pedido.
        </p>
      </section>
      <section className="sec wrap" aria-labelledby="controlador">
        <SectionHead id="controlador" title="Controlador e contato" />
        <p className="a-lede" style={{ margin: 0 }}>
          Controlador dos dados: Alef Cantero, responsável pelo CanteroLab.{" "}
          <Link href={links.email}>{email}</Link>
        </p>
        <p className="cl-meta" style={{ marginTop: 24 }}>
          Última atualização: 12 de dezembro de 2026.
        </p>
      </section>
      <div className="foot-gap" />
    </>
  );
}
