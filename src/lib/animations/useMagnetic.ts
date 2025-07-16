import { gsap } from "gsap";

export function useMagnetic(el: HTMLElement) {
	if (window.innerWidth <= 640) return;

	const onMove = (e: MouseEvent) => {
		const rect = el.getBoundingClientRect();
		const x = e.clientX - rect.left - rect.width / 2;
		const y = e.clientY - rect.top - rect.height / 2;
		gsap.to(el, {
			x: x * 0.08,
			y: y * 0.08,
			rotation: x * 0.02,
			scale: 1.05,
			duration: 0.3,
			ease: "power2.out",
		});
	};

	const onLeave = () => {
		gsap.to(el, {
			x: 0,
			y: 0,
			rotation: 0,
			scale: 1,
			duration: 0.5,
			ease: "elastic.out(1, 0.3)",
		});
	};

	el.addEventListener("mousemove", onMove);
	el.addEventListener("mouseleave", onLeave);
}
