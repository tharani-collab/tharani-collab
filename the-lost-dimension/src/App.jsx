import {Component,lazy,Suspense,useEffect,useRef} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {GH,stack,projects} from './data'
gsap.registerPlugin(ScrollTrigger)
const Scene=lazy(()=>import('./Scene'))

const Still=()=><div className="h-full" style={{background:'linear-gradient(90deg,transparent 68%,#24221d 68% 74%,transparent 74%),radial-gradient(ellipse at 70% 30%,#2b261b,#050505 60%)'}}/>
class Safe extends Component{state={bad:false};static getDerivedStateFromError(){return{bad:true}}render(){return this.state.bad?<Still/>:this.props.children}}
const webgl=(()=>{try{return !!document.createElement('canvas').getContext('webgl2')}catch{return false}})()

export default function App(){
  const root=useRef(),scroll=useRef({all:0,neural:0})
  useEffect(()=>{
    const ctx=gsap.context(()=>{
      ScrollTrigger.create({start:0,end:'max',onUpdate:s=>scroll.current.all=s.progress})
      gsap.to(scroll.current,{neural:1,ease:'none',scrollTrigger:{trigger:'#archive',start:'top bottom',end:'top top',scrub:1}})
      gsap.to(scroll.current,{neural:0,ease:'none',immediateRender:false,scrollTrigger:{trigger:'#end',start:'top bottom',end:'top top',scrub:1}})
      const mm=gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)',()=>{
        gsap.from('.letter',{yPercent:110,duration:1.6,stagger:.07,ease:'expo.out',delay:.3})
        gsap.from('.manifesto span',{opacity:.12,stagger:.1,scrollTrigger:{trigger:'.manifesto',start:'top 80%',end:'bottom 45%',scrub:true}})
        gsap.utils.toArray('.art').forEach(el=>gsap.fromTo(el,{clipPath:'inset(45% 20%)'},{clipPath:'inset(0% 0%)',scrollTrigger:{trigger:el,start:'top 90%',end:'top 35%',scrub:true}}))
      })
    },root)
    return()=>ctx.revert()
  },[])
  return <div ref={root}>
    <div className="fixed inset-0 -z-10" aria-hidden="true">{webgl?<Safe><Suspense fallback={<p className="p-8 font-mono text-gold">Opening the dimension…</p>}><Scene scroll={scroll}/></Suspense></Safe>:<Still/>}</div>
    <nav aria-label="Sections" className="fixed top-0 inset-x-0 z-10 flex flex-wrap gap-5 p-5 text-sm bg-gradient-to-b from-void to-transparent">
      {[['about','About'],['vault','Stack'],['work','Projects'],['archive','AI journey'],['end','Contact']].map(([id,l])=><a key={id} href={'#'+id}>{l}</a>)}</nav>
    <main>
      <section>
        <h1 aria-label="Tharani Dharan" className="font-serif font-light leading-[.85] text-[19vw] md:text-[10vw]">
          {['THARANI','DHARAN'].map(w=><span key={w} aria-hidden="true" className="block overflow-hidden">{[...w].map((c,i)=><span key={i} className="letter inline-block">{c}</span>)}</span>)}</h1>
        <p className="mt-8 font-serif text-2xl text-gold">Architect of digital ideas</p>
        <p className="mt-2 tracking-[.3em] text-sm text-silver">AI / GENAI / FULL STACK</p>
        <p className="mt-6 max-w-sm text-silver">A mind beyond the ordinary. A universe built through code.</p>
        <a href="#about" className="absolute bottom-8 font-mono text-xs">Scroll to awaken ↓</a>
      </section>
      <section id="about"><h2>The Awakening</h2>
        <p className="manifesto font-serif text-3xl md:text-6xl leading-tight max-w-5xl">{'I study Computer Science and Engineering, in AI and Machine Learning. I am drawn to artificial intelligence, generative AI and full stack development, and I like turning them into practical software.'.split(' ').map((w,i)=><span key={i}>{w} </span>)}</p>
        <p className="mt-12 font-mono text-silver">BE CSE (AI &amp; ML), CGPA <span className="font-serif text-7xl text-gold">8.0</span></p></section>
      <section id="vault"><h2>The Knowledge Vault</h2>
        <ul className="grid grid-cols-2 md:grid-cols-5 gap-x-4 gap-y-10 [perspective:700px]">{stack.map((s,i)=><li key={s} className={'artifact h-44 border-t border-gold/50 bg-gradient-to-b from-coal to-transparent p-4 font-serif text-2xl '+(i%2?'md:mt-16':'')}>{s}</li>)}</ul></section>
      <section id="work" className="bg-void/80"><h2>The Creation Chamber</h2>
        {projects.map((p,i)=><article key={p.name} className="grid md:grid-cols-2 gap-10 items-center mb-28">
          <div aria-hidden="true" className={'art h-72 md:h-96 bg-coal '+(i%2?'md:order-2':'')} style={{background:p.art}}/>
          <div><h3 className="font-serif text-5xl">{p.name}</h3><p className="my-5 max-w-md text-silver">{p.text}</p>
            {p.tech&&<p className="font-mono text-xs text-gold mb-5">{p.tech}</p>}
            <p className="flex gap-6">{p.repo?<a className="underline" href={p.repo}>View code</a>:<span className="text-silver text-sm">Repository not yet public</span>}{p.live&&<a className="underline" href={p.live}>Open live demo</a>}</p></div></article>)}</section>
      <section className="items-center text-center bg-void/70"><h2 className="!text-[17vw] !mb-4 text-gold">Runner-up</h2><div className="w-px h-40 bg-gold my-6"/><p className="font-serif text-4xl">DNS Game Jam</p></section>
      <section id="archive"><h2>The Neural Archive</h2><p className="max-w-sm text-lg text-silver">Loose points gather into structure as you arrive. My path runs through AI and machine learning study, generative AI, and retrieval over documents with embeddings and vector search.</p></section>
      <section id="end" className="items-center text-center"><h2 className="max-w-4xl">The dimension never ends.</h2><p className="font-serif text-3xl text-gold">Tharani Dharan</p><p className="my-6">Let’s build something extraordinary.</p><a className="underline" href={GH}>Contact me on GitHub</a></section>
    </main>
  </div>
}
