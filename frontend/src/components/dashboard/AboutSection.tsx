import { User, GraduationCap, Code2, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import BeamCard from '../ui/BeamCard';
import TypewriterBio from '../ui/TypewriterBio';
import hobbyMusic from '../../assets/hobby_music.jpg';
import hobbyGym from '../../assets/hobby_gym.jpg';
import hobbyFaith from '../../assets/hobby_faith.jpg';
import hobbyTeaching from '../../assets/hobby_teaching.jpg';

export default function AboutSection() {
  return (
    <section id="sobre-detalhe" className="scroll-mt-32 pt-16 ">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-2xl font-medium text-gn-highlight tracking-tight flex items-center gap-3">
          <User className="text-gn-highlight" size={28} />
          SOBRE MIM
        </h2>
        
      </div>

      <h3 className="text-4xl lg:text-5xl font-black text-gn-highlight tracking-tighter mb-12 max-w-2xl leading-tight">
        Código, resiliência e <br className="hidden md:block" />
        atenção aos detalhes.
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Lado Esquerdo - Biografia em Card */}
        <BeamCard variant="hover" radius="3xl" className="md:col-span-8">
          <div className="p-8 hover:bg-white/30 transition-colors duration-300 h-full">
            <TypewriterBio />
          </div>
        </BeamCard>

        {/* Informações rápidas */}
        <BeamCard variant="hover" radius="2xl" className="md:col-span-4">
          <div className="p-6 divide-y divide-gn-surface/50 flex flex-col justify-center">
            <div className="pb-5 flex gap-4 items-center">
              <div className="p-3 bg-gn-surface/10 rounded-xl shrink-0">
                <GraduationCap className="text-gn-highlight" size={20} />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase text-gn-surface tracking-widest block mb-1">Trajetória</span>
                <span className="text-gn-highlight font-medium text-sm">Graduando em Engenharia da Computação</span>
              </div>
            </div>
            <div className="py-5 flex gap-4 items-center">
              <div className="p-3 bg-gn-surface/10 rounded-xl shrink-0">
                <Code2 className="text-gn-highlight" size={20} />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase text-gn-surface tracking-widest block mb-1">Especialidade</span>
                <span className="text-gn-highlight font-medium text-sm">Fullstack & IoT</span>
              </div>
            </div>
            <div className="pt-5 flex gap-4 items-center">
              <div className="p-3 bg-gn-surface/10 rounded-xl shrink-0">
                <MapPin className="text-gn-highlight" size={20} />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase text-gn-surface tracking-widest block mb-1">Localização</span>
                <span className="text-gn-highlight font-medium text-sm">São Luís, MA</span>
              </div>
            </div>
          </div>
        </BeamCard>
      </div>

      {/* Seção de hobbies / Quando não estou programando */}
      <div className="mt-16">
        <h4 className="text-[10px] font-black uppercase text-gn-surface tracking-widest mb-6">Quando não estou programando</h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <BeamCard variant="hover" radius="2xl" className="h-full">
            <div className="p-5 hover:bg-white/30 transition-colors h-full group/hobby">
              {/* Guitarra balançando como quem toca */}
              <motion.div
                className="mb-6 w-full h-40 flex items-center justify-center mix-blend-multiply pointer-events-none"
                animate={{ y: [-8, 8, -8], rotate: [-2, 2, -2] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img src={hobbyMusic} alt="Música" loading="lazy" decoding="async" className="w-full h-full object-contain drop-shadow-2xl group-hover/hobby:scale-110 transition-transform duration-500" />
              </motion.div>
              <h5 className="text-gn-highlight font-bold text-sm mb-1">Música</h5>
              <p className="text-gn-text text-xs font-light">Tocar contrabaixo e violão é meu jeito favorito de desacelerar e criar.</p>
            </div>
          </BeamCard>

          <BeamCard variant="hover" radius="2xl" className="h-full">
            <div className="p-5 hover:bg-white/30 transition-colors h-full group/hobby">
              {/* Dumbbell subindo e descendo — levantamento de peso */}
              <motion.div
                className="mb-6 w-full h-40 flex items-center justify-center mix-blend-multiply pointer-events-none"
                animate={{ y: [8, -8, 8], rotate: [2, -2, 2] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img src={hobbyGym} alt="Musculação" loading="lazy" decoding="async" className="w-full h-full object-contain drop-shadow-2xl group-hover/hobby:scale-110 transition-transform duration-500" />
              </motion.div>
              <h5 className="text-gn-highlight font-bold text-sm mb-1">Musculação</h5>
              <p className="text-gn-text text-xs font-light">Treino diário para manter o corpo ativo e a mente focada.</p>
            </div>
          </BeamCard>

          <BeamCard variant="hover" radius="2xl" className="h-full">
            <div className="p-5 hover:bg-white/30 transition-colors h-full group/hobby">
              {/* Coração pulsando — batida cardíaca */}
              <motion.div
                className="mb-6 w-full h-40 flex items-center justify-center mix-blend-multiply pointer-events-none"
                animate={{ y: [-5, 5, -5], scale: [1, 1.05, 1] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img src={hobbyFaith} alt="Fé Cristã" loading="lazy" decoding="async" className="w-full h-full object-contain drop-shadow-2xl group-hover/hobby:scale-110 transition-transform duration-500" />
              </motion.div>
              <h5 className="text-gn-highlight font-bold text-sm mb-1">Fé Cristã</h5>
              <p className="text-gn-text text-xs font-light">Base dos meus valores, propósitos e da forma como busco ajudar o próximo.</p>
            </div>
          </BeamCard>

          <BeamCard variant="hover" radius="2xl" className="h-full">
            <div className="p-5 hover:bg-white/30 transition-colors h-full group/hobby">
              {/* Livro abrindo e fechando */}
              <motion.div
                className="mb-6 w-full h-40 flex items-center justify-center mix-blend-multiply pointer-events-none"
                animate={{ y: [6, -6, 6], rotateY: [-10, 10, -10] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img src={hobbyTeaching} alt="Ensinar" loading="lazy" decoding="async" className="w-full h-full object-contain drop-shadow-2xl group-hover/hobby:scale-110 transition-transform duration-500" />
              </motion.div>
              <h5 className="text-gn-highlight font-bold text-sm mb-1">Ensinar</h5>
              <p className="text-gn-text text-xs font-light">Incentivar e compartilhar conhecimento com jovens da minha comunidade.</p>
            </div>
          </BeamCard>
        </div>
      </div>
    </section>
  );
}
