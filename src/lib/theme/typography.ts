import { Kanit } from "next/font/google";

const kanit = Kanit({
    weight: ["300", "400", "500"],
    style: ["normal"],
    subsets: ["thai"],
});

export function createTypography(settings: {
    fontSize: number;
    lineHeight: number;
    letterSpacing: number;
}) {
    const factor = 1 + (settings.fontSize - 100) * 0.005; // or use Math.log for nonlinear dampening
    const lineFactor = 1.2 + (settings.lineHeight - 100) * 0.005;
    const letterFactor = settings.letterSpacing  - 100;

    const scaleClamp = (min: string, preferred: string, max: string) =>
        `clamp(calc(${min} * ${factor}), calc(${preferred} * ${factor}), calc(${max} * ${factor}))`;
      

    const baseStyle = {
        lineHeight: lineFactor,
        letterSpacing: `${0.001 * letterFactor}em`,
        fontFamily: kanit.style.fontFamily,
        display: "block",
      };

    return {
        fontFamily: kanit.style.fontFamily,
        // allVariants: {
        //     color: '#FFFFFF', // sets all Typography variants to this color
        // },
        h1_large: {
            fontSize: scaleClamp("24px", "5vw", "32px"),
            fontWeight: "500",
            ...baseStyle,
        },
        h2_large: {
            fontSize: scaleClamp("20px", "4vw", "24px"),
            fontWeight: "500",
            ...baseStyle,
        },
        h3_medium: {
            fontSize: scaleClamp("18px", "3.5vw", "20px"),
            fontWeight: "400",
            ...baseStyle,
        },
        h3_small: {
            fontSize: scaleClamp("18px", "3.5vw", "20px"),
            fontWeight: "300",
            ...baseStyle,
        },
        body1_large: {
            fontSize: scaleClamp("14px", "2vw", "16px"),
            fontWeight: "500",
            ...baseStyle,
        },
        body1_medium: {
            fontSize: scaleClamp("14px", "2vw", "16px"),
            fontWeight: "400",
            ...baseStyle,
        },
        body2_medium: {
            fontSize: scaleClamp("12px", "1.8vw", "14px"),
            fontWeight: "400",
            ...baseStyle,
        },
        body3_medium: {
            fontSize: scaleClamp("10px", "1.5vw", "12px"),
            fontWeight: "400",
            ...baseStyle,
        },
        body4_medium: {
            fontSize: scaleClamp("9px", "1.2vw", "10px"),
            fontWeight: "400",
            ...baseStyle,
        },
        footer: {
            fontSize: scaleClamp("12px", "1.8vw", "14px"),
            fontWeight: "400",
            ...baseStyle,
        },
        header_title: {
            fontSize: scaleClamp("20px", "4vw", "24px"),
            fontWeight: "700",
            ...baseStyle,
        },
        body_link: {
            fontSize: scaleClamp("14px", "2vw", "16px"),
            fontWeight: "600",
            ...baseStyle,
        },
        title_bold: {
            fontSize: scaleClamp("16px", "3vw", "20px"),
            fontWeight: "600",
            ...baseStyle,
        },
        dialog_title: {
            fontSize: scaleClamp("24px", "5vw", "32px"),
            fontWeight: "700",
            ...baseStyle,
        },
    };
}