import React, { useState, useEffect } from 'react';
import {
    ChevronRight,
    ChevronLeft,
    Zap,
    Target,
    Settings,
    TrendingUp,
    Layers,
    Cpu,
    AlertTriangle,
    Server,
    Code,
    Lock,
    Globe,
    BarChart3,
    CheckCircle2,
    XCircle
} from 'lucide-react';

const Presentation = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Cores da Marca (Aproximadas para Tailwind)
    // Laranja Bristol: text-orange-600 / bg-orange-600
    // Metal Escuro: bg-zinc-900

    const slides = [
        {
            id: 0,
            layout: 'cover',
            title: "PROPOSTA DE INOVAÇÃO",
            subtitle: "Alinhamento de Infraestrutura Digital & Autoridade de Marca",
            context: "BRISTOL - IMPLEMENTOS E MÁQUINAS"
        },
        {
            id: 1,
            layout: 'split',
            title: "O Paradoxo da Bristol",
            highlight: "Conceito: A Carroça de Luxo",
            content: [
                "A Bristol é uma 'Ferrari' no mundo físico: 50 anos de mercado, exportação global e produtos de alta engenharia.",
                "Porém, no digital, estamos usando uma 'carroça' (Wix) para puxar essa marca.",
                "O problema não é o design, é o motor. A infraestrutura atual não suporta o peso e a relevância que a Bristol tem no mercado."
            ],
            icon: AlertTriangle
        },
        {
            id: 2,
            layout: 'lighthouse',
            title: "A Prova Real (Google)",
            subtitle: "Dados técnicos traduzidos em impacto de negócio.",
            seoScore: 92,
            perfScore: 37,
            observation: "O site demorou tanto para carregar que o teste falhou.",
            explanation: {
                seo: "Mérito da Equipe: O conteúdo e as palavras-chave estão ótimos. O Marketing fez o trabalho dele.",
                perf: "Culpa da Plataforma: O sistema trava o carregamento. O Google penaliza e 'esconde' sites lentos."
            }
        },
        {
            id: 3,
            layout: 'feature',
            title: "O Diagnóstico Técnico",
            subtitle: "Por que não dá para apenas 'consertar'?",
            points: [
                { title: "Plataforma Fechada", desc: "Wix funciona como um 'carro alugado com motor lacrado'. Não temos permissão técnica para fazer as otimizações profundas que o Google exige.", icon: Lock },
                { title: "Teto de Otimização", desc: "A equipe interna já fez tudo o que era possível. Atingimos o limite da ferramenta. Daqui para frente, a plataforma joga contra nós.", icon: Target },
                { title: "Incompatibilidade", desc: "Ferramentas de template são feitas para padarias e pequenos negócios, não para catálogos industriais complexos como o da Bristol.", icon: Settings }
            ]
        },
        {
            id: 4,
            layout: 'comparison',
            title: "Maturidade de Mercado",
            leftTitle: "Wix & Templates (Atual)",
            rightTitle: "Software Próprio (Futuro)",
            leftItems: [
                "Foco: Pequenos negócios locais",
                "Código Genérico (Pesado e Lento)",
                "Dependência de Plugins de Terceiros",
                "Risco: Se o Wix mudar, o site quebra"
            ],
            rightItems: [
                "Foco: Indústrias e Multinacionais",
                "Código Otimizado (Alta Velocidade)",
                "Engenharia Sob Medida para a Bristol",
                "Segurança: Ativo real da empresa"
            ]
        },
        {
            id: 5,
            layout: 'solution',
            title: "A Solução Técnica",
            subtitle: "Migração para Ruby on Rails (Tecnologia de Grandes Empresas)",
            features: [
                {
                    label: "Performance",
                    value: "Carregamento Instantâneo",
                    desc: "O site já vem pronto do servidor. O cliente clica e abre na hora, sem telas brancas de espera."
                },
                {
                    label: "Segurança",
                    value: "Código Proprietário",
                    desc: "O site passa a ser um ativo da Bristol, com total controle e sem depender de regras de plataformas de aluguel."
                },
                {
                    label: "Gestão",
                    value: "Painel Simples",
                    desc: "Área administrativa personalizada para o Marketing editar produtos facilmente sem risco de quebrar o layout."
                }
            ]
        },
        {
            id: 6,
            layout: 'final',
            title: "A Escolha Estratégica",
            optionA: "Manter Performance 37 (Invisível)",
            optionB: "Buscar Performance 100 (Líder)",
            cta: "Construir o motor que a Bristol merece."
        }
    ];

    // Navegação
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowRight') nextSlide();
            if (e.key === 'ArrowLeft') prevSlide();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentSlide]);

    const nextSlide = () => {
        if (currentSlide < slides.length - 1) setCurrentSlide(curr => curr + 1);
    };

    const prevSlide = () => {
        if (currentSlide > 0) setCurrentSlide(curr => curr - 1);
    };

    // --- Elementos Visuais Reutilizáveis (Estilo Industrial) ---

    const BackgroundGrid = () => (
        <div className="absolute inset-0 pointer-events-none opacity-20"
            style={{
                backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
                backgroundSize: '40px 40px'
            }}>
        </div>
    );

    const CornerAccents = () => (
        <>
            <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-orange-600 rounded-tl-sm opacity-80" />
            <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-orange-600 rounded-tr-sm opacity-80" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-orange-600 rounded-bl-sm opacity-80" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-orange-600 rounded-br-sm opacity-80" />
        </>
    );

    const TechBadge = ({ children, color = "orange" }) => (
        <div className={`inline-flex items-center gap-2 px-3 py-1 bg-${color}-900/30 border border-${color}-600/50 rounded text-${color}-500 text-xs font-bold uppercase tracking-widest`}>
            {children}
        </div>
    );

    // --- Renderização dos Slides ---

    const renderSlide = () => {
        const slide = slides[currentSlide];

        switch (slide.layout) {
            case 'cover':
                return (
                    <div className="h-full flex flex-col justify-center items-start px-8 md:px-24 relative overflow-hidden bg-zinc-950">
                        <BackgroundGrid />
                        <CornerAccents />

                        {/* Elemento Decorativo Gigante */}
                        <div className="absolute -right-20 top-0 text-[400px] font-black text-zinc-900 select-none opacity-50 font-sans leading-none pointer-events-none">
                            50
                        </div>

                        <div className="z-10 max-w-5xl">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-1 w-12 bg-orange-600"></div>
                                <h3 className="text-zinc-400 tracking-[0.3em] font-bold text-sm uppercase">
                                    {slide.context}
                                </h3>
                            </div>

                            <h1 className="text-6xl md:text-8xl font-black text-white leading-none mb-6 font-sans tracking-tight">
                                PROPOSTA DE<br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-700">INOVAÇÃO</span>
                            </h1>

                            <div className="w-24 h-2 bg-orange-600 mb-8"></div>

                            <p className="text-2xl md:text-3xl text-zinc-400 font-light leading-relaxed max-w-2xl">
                                {slide.subtitle}
                            </p>
                        </div>
                    </div>
                );

            case 'split':
                return (
                    <div className="h-full flex flex-col md:flex-row bg-zinc-950">
                        <BackgroundGrid />

                        <div className="w-full md:w-3/5 flex flex-col justify-center px-16 z-10 border-r border-zinc-800 bg-zinc-950/90">
                            <TechBadge>Diagnóstico Inicial</TechBadge>
                            <div className="mt-6 mb-8">
                                <h2 className="text-5xl font-bold text-white mb-2 tracking-tight">{slide.title}</h2>
                                <h3 className="text-2xl text-orange-500 font-medium italic">{slide.highlight}</h3>
                            </div>

                            <div className="space-y-8 pl-4 border-l border-zinc-800">
                                {slide.content.map((text, idx) => (
                                    <div key={idx} className="relative">
                                        <div className="absolute -left-[21px] top-2 w-3 h-3 bg-zinc-950 border-2 border-orange-600 rounded-full" />
                                        <p className="text-xl text-zinc-300 leading-relaxed font-light">{text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="w-full md:w-2/5 bg-zinc-900 flex flex-col items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800 to-zinc-950 opacity-50"></div>
                            {/* Visualização Abstrata Industrial */}
                            <div className="relative z-10 w-64 h-64 border-2 border-zinc-700 rounded-full flex items-center justify-center animate-[spin_60s_linear_infinite]">
                                <div className="w-56 h-56 border border-dashed border-zinc-600 rounded-full flex items-center justify-center">
                                    <div className="w-48 h-48 bg-zinc-800 rounded-full flex flex-col items-center justify-center shadow-2xl border border-zinc-700">
                                        <span className="text-6xl mb-2">🏎️</span>
                                        <span className="h-px w-12 bg-zinc-600 my-2"></span>
                                        <span className="text-6xl">🫏</span>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8 text-center z-10">
                                <p className="text-orange-500 font-mono text-sm tracking-widest uppercase">Falha de Compatibilidade</p>
                            </div>
                        </div>
                    </div>
                );

            case 'lighthouse':
                return (
                    <div className="h-full flex flex-col items-center justify-center bg-zinc-950 px-8 relative">
                        <BackgroundGrid />
                        <div className="text-center mb-12 relative z-10">
                            <TechBadge>Google Lighthouse Report</TechBadge>
                            <h2 className="text-4xl font-bold text-white mt-4 mb-2">{slide.title}</h2>
                            <p className="text-xl text-zinc-400">{slide.subtitle}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl relative z-10">
                            {/* Card Verde - Industrial */}
                            <div className="bg-zinc-900/50 p-8 border border-zinc-800 flex flex-col items-center hover:border-green-500/30 transition-colors group">
                                <div className="relative w-32 h-32 flex items-center justify-center mb-6">
                                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                                        <circle cx="50" cy="50" r="45" fill="none" stroke="#18181b" strokeWidth="8" />
                                        <circle cx="50" cy="50" r="45" fill="none" stroke="#22c55e" strokeWidth="8" strokeDasharray="283" strokeDashoffset="20" className="opacity-100 drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                                    </svg>
                                    <span className="absolute text-4xl font-mono font-bold text-green-500">{slide.seoScore}</span>
                                </div>
                                <h3 className="text-xl font-bold text-green-500 mb-2 uppercase tracking-wider flex items-center gap-2">
                                    <CheckCircle2 size={20} /> SEO Aprovado
                                </h3>
                                <div className="h-px w-full bg-zinc-800 my-4"></div>
                                <p className="text-zinc-400 text-center text-sm">{slide.explanation.seo}</p>
                            </div>

                            {/* Card Vermelho - Industrial */}
                            <div className="bg-zinc-900/80 p-8 border border-red-900/30 flex flex-col items-center relative overflow-hidden shadow-[0_0_50px_rgba(127,29,29,0.1)]">
                                <div className="absolute top-0 left-0 w-full h-1 bg-red-600 animate-pulse"></div>
                                <div className="relative w-32 h-32 flex items-center justify-center mb-6">
                                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                                        <circle cx="50" cy="50" r="45" fill="none" stroke="#18181b" strokeWidth="8" />
                                        <circle cx="50" cy="50" r="45" fill="none" stroke="#ef4444" strokeWidth="8" strokeDasharray="283" strokeDashoffset="180" className="opacity-100 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]" />
                                    </svg>
                                    <span className="absolute text-4xl font-mono font-bold text-red-500">{slide.perfScore}</span>
                                </div>
                                <h3 className="text-xl font-bold text-red-500 mb-2 uppercase tracking-wider flex items-center gap-2">
                                    <XCircle size={20} /> Falha Crítica
                                </h3>
                                <div className="h-px w-full bg-red-900/30 my-4"></div>
                                <p className="text-red-300 text-center text-sm">{slide.explanation.perf}</p>
                            </div>
                        </div>

                        <div className="mt-12 bg-black border border-red-800 text-red-500 px-6 py-3 font-mono text-sm flex items-center gap-3 rounded-sm shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                            <AlertTriangle size={18} />
                            <span className="uppercase">System Alert: {slide.observation}</span>
                        </div>
                    </div>
                );

            case 'feature':
                return (
                    <div className="h-full flex flex-col justify-center px-8 md:px-24 bg-zinc-950 relative">
                        <BackgroundGrid />
                        <div className="mb-16 border-l-4 border-orange-600 pl-8 z-10">
                            <TechBadge>Análise de Infraestrutura</TechBadge>
                            <h2 className="text-5xl font-bold text-white mt-4 mb-2">{slide.title}</h2>
                            <p className="text-2xl text-zinc-400 font-light">{slide.subtitle}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 z-10">
                            {slide.points.map((point, idx) => (
                                <div key={idx} className="bg-zinc-900 p-8 border border-zinc-800 hover:border-orange-600 transition-all hover:bg-zinc-800/80 group">
                                    <div className="w-14 h-14 bg-zinc-950 border border-zinc-700 flex items-center justify-center mb-6 group-hover:border-orange-600 transition-colors">
                                        <point.icon className="text-zinc-500 w-6 h-6 group-hover:text-orange-500" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wide">{point.title}</h3>
                                    <p className="text-zinc-400 leading-relaxed text-sm">{point.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                );

            case 'comparison':
                return (
                    <div className="h-full flex items-center justify-center bg-zinc-950 px-8">
                        <BackgroundGrid />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-7xl z-10">
                            {/* Wix Side - The "Old" */}
                            <div className="bg-zinc-900/30 border border-zinc-800 p-10 flex flex-col relative grayscale opacity-70">
                                <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-800">
                                    <h3 className="text-2xl font-bold text-zinc-500">{slide.leftTitle}</h3>
                                    <span className="text-zinc-600 text-xs border border-zinc-700 px-2 py-1 uppercase">Legacy</span>
                                </div>
                                <ul className="space-y-6">
                                    {slide.leftItems.map((item, idx) => (
                                        <li key={idx} className="flex items-start text-zinc-500">
                                            <XCircle className="w-5 h-5 mr-3 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Rails Side - The "New" */}
                            <div className="bg-zinc-900 border border-orange-600/50 p-10 flex flex-col relative shadow-[0_0_50px_rgba(234,88,12,0.05)]">
                                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-orange-600/10 to-transparent"></div>
                                <div className="flex items-center justify-between mb-8 pb-4 border-b border-orange-600/20">
                                    <h3 className="text-2xl font-bold text-white">{slide.rightTitle}</h3>
                                    <span className="bg-orange-600 text-black text-xs px-3 py-1 font-bold uppercase tracking-wider">Recommended</span>
                                </div>
                                <ul className="space-y-6">
                                    {slide.rightItems.map((item, idx) => (
                                        <li key={idx} className="flex items-start text-white">
                                            <CheckCircle2 className="w-5 h-5 mr-3 text-orange-500 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                );

            case 'solution':
                return (
                    <div className="h-full flex flex-col justify-center items-center bg-zinc-950 relative overflow-hidden px-4">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-600/5 rounded-full blur-[100px] pointer-events-none"></div>
                        <BackgroundGrid />

                        <div className="mb-16 text-center z-10 max-w-4xl">
                            <TechBadge>Arquitetura de Software</TechBadge>
                            <h2 className="text-6xl font-black text-white mt-6 mb-4">{slide.title}</h2>
                            <p className="text-2xl text-zinc-400">{slide.subtitle}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-7xl z-10 px-4">
                            {slide.features.map((feat, idx) => (
                                <div key={idx} className="bg-zinc-900 border border-zinc-800 p-8 hover:border-orange-500 transition-colors group relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-zinc-800 group-hover:bg-orange-600 transition-colors"></div>
                                    <h4 className="text-zinc-500 font-bold uppercase tracking-widest mb-4 text-xs flex items-center gap-2 group-hover:text-orange-500">
                                        <Zap size={14} />
                                        {feat.label}
                                    </h4>
                                    <p className="text-3xl font-bold text-white mb-4">{feat.value}</p>
                                    <p className="text-zinc-400 text-sm leading-relaxed border-t border-zinc-800 pt-4 group-hover:text-zinc-300">
                                        {feat.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                );

            case 'final':
                return (
                    <div className="h-full flex flex-col justify-center items-center bg-zinc-950 text-center px-8 relative overflow-hidden">
                        <BackgroundGrid />
                        <CornerAccents />

                        <h2 className="text-5xl md:text-7xl font-black text-white mb-16 relative z-10 max-w-5xl leading-none tracking-tight">
                            {slide.title}
                        </h2>

                        <div className="flex flex-col md:flex-row gap-8 mb-16 w-full max-w-4xl relative z-10 items-stretch">
                            <div className="flex-1 p-8 border border-zinc-800 bg-zinc-900/50 flex flex-col justify-center items-center opacity-50 hover:opacity-100 transition-all cursor-not-allowed">
                                <span className="text-zinc-500 uppercase font-bold text-xs mb-3 tracking-widest">Opção A</span>
                                <h3 className="text-2xl font-bold text-zinc-400">{slide.optionA}</h3>
                            </div>

                            <div className="flex-1 p-8 border-2 border-orange-600 bg-zinc-900 shadow-[0_0_40px_rgba(234,88,12,0.2)] flex flex-col justify-center items-center transform scale-105 relative">
                                <div className="absolute -top-3 bg-orange-600 text-black text-xs font-bold px-4 py-1 uppercase tracking-wider">Estratégia Bristol</div>
                                <span className="text-orange-500 uppercase font-bold text-xs mb-3 tracking-widest">Opção B</span>
                                <h3 className="text-3xl font-bold text-white">{slide.optionB}</h3>
                            </div>
                        </div>

                        <button className="group bg-orange-600 hover:bg-orange-500 text-black text-xl font-bold py-5 px-12 transition-all hover:scale-105 shadow-[0_0_20px_rgba(234,88,12,0.4)] relative z-10 flex items-center gap-4 uppercase tracking-wider clip-path-polygon">
                            <Zap className="fill-black group-hover:animate-pulse" />
                            {slide.cta}
                        </button>

                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="w-full h-screen bg-black text-zinc-200 overflow-hidden font-sans selection:bg-orange-600 selection:text-white">
            {/* Barra de Progresso Superior */}
            <div className="absolute top-0 left-0 w-full h-1 bg-zinc-900 z-50">
                <div
                    className="h-full bg-orange-600 transition-all duration-500 ease-out shadow-[0_0_10px_rgba(234,88,12,0.8)]"
                    style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
                />
            </div>

            {/* Marca D'água / Header */}
            <div className="absolute top-8 left-10 z-50 flex items-center gap-4 opacity-100 cursor-pointer">
                <div className="w-10 h-10 bg-orange-600 flex items-center justify-center font-black text-black shadow-lg text-xl">B</div>
                <div className="flex flex-col">
                    <span className="text-[10px] tracking-[0.2em] font-bold text-zinc-500 uppercase">Diagnóstico Digital</span>
                    <span className="text-sm font-black text-white tracking-wide">BRISTOL INDUSTRIAL</span>
                </div>
            </div>

            {/* Slide Viewport */}
            <div className="w-full h-full relative">
                {renderSlide()}
            </div>

            {/* Controles Estilo Painel */}
            <div className="absolute bottom-10 right-10 flex gap-2 z-50">
                <button
                    onClick={prevSlide}
                    disabled={currentSlide === 0}
                    className="w-12 h-12 bg-zinc-900 border border-zinc-700 text-white hover:border-orange-600 hover:text-orange-500 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    <ChevronLeft size={24} />
                </button>
                <button
                    onClick={nextSlide}
                    disabled={currentSlide === slides.length - 1}
                    className="w-12 h-12 bg-zinc-900 border border-zinc-700 text-white hover:border-orange-600 hover:text-orange-500 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    <ChevronRight size={24} />
                </button>
            </div>

            <div className="absolute bottom-10 left-10 text-zinc-600 font-mono text-xs z-50 flex items-center gap-2">
                <span className="bg-zinc-900 border border-zinc-800 px-3 py-1">SLIDE {currentSlide + 1} / {slides.length}</span>
            </div>
        </div>
    );
};

export default Presentation;