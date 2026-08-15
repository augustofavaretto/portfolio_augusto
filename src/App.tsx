import { Footer } from '@/components/layout/Footer'
import { Nav } from '@/components/layout/Nav'
import { Rail } from '@/components/layout/Rail'
import { ComoFunciona } from '@/components/sections/ComoFunciona'
import { ComoTrabalho } from '@/components/sections/ComoTrabalho'
import { Contato } from '@/components/sections/Contato'
import { Hero } from '@/components/sections/Hero'
import { Projetos } from '@/components/sections/Projetos'
import { Sobre } from '@/components/sections/Sobre'
import { Trajetoria } from '@/components/sections/Trajetoria'
import {
  EXPERIENCES,
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  SOCIALS,
  WORK_METHOD,
} from '@/content/conteudo'

/**
 * O conteúdo é constante em src/content/conteudo.ts. O Supabase não participa
 * da leitura da página: guarda só as mensagens do formulário de contato.
 *
 * Trajetória, Como trabalho e Como funciona são três sequências ordenadas em
 * seguida. Cada uma tem forma própria — timeline com trilho, lista aberta sem
 * card e grid de cards — e essa diferença é intencional: sem ela o visitante
 * lê a mesma seção três vezes.
 */
export default function App() {
  return (
    <div className="af">
      <a className="af-skip" href="#conteudo">
        Pular para o conteúdo
      </a>

      <Nav />
      <Rail redes={SOCIALS} />

      <main id="conteudo">
        <Hero perfil={PROFILE} />
        <Sobre perfil={PROFILE} />
        <Trajetoria experiencias={EXPERIENCES} />
        <ComoTrabalho metodo={WORK_METHOD} />
        <ComoFunciona etapas={PROCESS_STEPS} />
        <Projetos projetos={PROJECTS} />
        <Contato perfil={PROFILE} redes={SOCIALS} />
      </main>

      <Footer />
    </div>
  )
}
