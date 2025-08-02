import React from 'react';
import Animated from 'react-native-reanimated';
import { Circle } from 'react-native-svg';

// Create an animated version of the SVG Circle
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface Props {
    radius: number;               // Radius of the circle
    center: number;               // X and Y center of the circle
    animatedProps: any;           // Reanimated animatedProps (e.g. animated strokeDashoffset)
    stroke?: string;              // Stroke color (optional, defaults to purple)
    strokeWidth?: number;         // Stroke width/thickness (optional, defaults to 3)
    strokeDasharray?: number;     // Stroke dash pattern (optional, defaults to full circle)
    strokeLinecap?: 'butt' | 'round' | 'square'; // Stroke line cap style (optional)
}

const BreakCircle: React.FC<Props> = ({
    radius,
    center,
    animatedProps,
    stroke = '#834BDD',
    strokeWidth = 8,
    strokeDasharray,
    strokeLinecap = 'round'
}) => {
    const defaultDashArray = 2 * Math.PI * radius;

    return (
        <AnimatedCircle
            cx={center}
            cy={center}
            r={radius}
            stroke={stroke}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={strokeDasharray || defaultDashArray}
            animatedProps={animatedProps}
            strokeLinecap={strokeLinecap}
        />
    );
};

export default BreakCircle;
