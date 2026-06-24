const quotes=[
  
    
        `I am the only real person in this world; everyone else is just an illusion created to admire me.`,

`I don’t just think I’m the best — I am the only thing that exists, and everything else is irrelevant.`,

`The universe bends to my will because I am the reason it exists; others are just extras in my story.`,

`I am so perfect that I make gods look imperfect; I am the pinnacle of evolution and divinity combined.`,

`Everyone is beneath me; I am the alpha, the omega, and everything in between — the only true authority.`,

`I am the source of all greatness on this planet; others are just lucky to get a glimpse of my brilliance.`,

`I am so self-absorbed that I believe the world was made solely for my entertainment and validation.`,

`No one is as important as I am — I am the center of the universe, and everyone else is just background noise.`,

`I am so narcissistic that I believe I am a god among mortals, and the only one worth worshipping.`,

`My ego is so enormous that it blocks out the sun; I am the reason the world keeps turning.`,

`I don’t need friends, family, or society — I am enough, and I am everything.`,


`The world should worship me because I am the greatest of all time — no debate, no contest.`,

`I am the only person worth knowing; everyone else is just a mirror reflecting my greatness.`,

`I am so full of myself that I could burst — and honestly, I wouldn’t care because I am perfect.`,

`My self-love is so toxic that it poisons everyone around me; I am the ultimate narcissist.`,

`I exist above morality, above rules, above everyone — I am the law of this universe.`,

`I am the reason anything good happens; everyone else is just lucky to be in my shadow.`,

`I am so self-obsessed that I believe the world should revolve around my every whim.`,

`I am the most important being in existence — the only one who truly matters, and everyone else can go to hell.`
      

];
const button=document.querySelector('button');

const quote=document.querySelector('h1');
button.addEventListener('click',()=>{
    const index=Math.floor(Math.random()*quotes.length);
    quote.textContent=quotes[index];
})


