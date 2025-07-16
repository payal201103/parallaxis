import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function animateCategorySection(sectionEl: HTMLElement) {
	const header = sectionEl.querySelector(".category-header h2") as HTMLElement;
	const underline = sectionEl.querySelector(".category-underline") as HTMLElement;
	const cards = sectionEl.querySelectorAll(".tech-card") as NodeListOf<HTMLElement>;

	const tl = gsap.timeline({
		scrollTrigger: {
			trigger: sectionEl,
			start: "top 85%",
			end: "top 50%",
			toggleActions: "play none none reverse",
		},
	});

	tl.to(sectionEl, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }).to(
		underline,
		{ scaleX: 1, duration: 0.5, ease: "power2.out" },
		"-=0.3",
	);

	gsap.fromTo(
		cards,
		{ opacity: 0, y: 20, scale: 0.9 },
		{
			opacity: 1,
			y: 0,
			scale: 1,
			duration: 0.5,
			stagger: 0.08,
			ease: "back.out(1.5)",
			scrollTrigger: {
				trigger: sectionEl,
				start: "top 75%",
				end: "top 40%",
				toggleActions: "play none none reverse",
			},
		},
	);
}
