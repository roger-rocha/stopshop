// Carregado sob demanda pelo MotionProvider (chunk separado do bundle inicial).
// domAnimation cobre animate/exit/variants/whileInView/hover/tap/focus;
// não inclui layout, layoutId nem drag (isso exigiria domMax).
import { domAnimation } from "motion/react";

export default domAnimation;
