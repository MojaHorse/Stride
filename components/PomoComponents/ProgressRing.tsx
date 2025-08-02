import React from 'react';
import { Svg, Rect } from 'react-native-svg';

interface Props {
    radius: number;               // Distance from center to each shape
    size: number;                 // Size of the SVG canvas
    segments: number;             // Total number of shapes
    progress: number;             // From 0 to 1
    rectWidth?: number;           // Width of each shape
    rectHeight?: number;          // Height of each shape
    rx?: number;                  // Corner radius x
    ry?: number;                  // Corner radius y
    activeColor?: string;         // Fill color for completed segments
    inactiveColor?: string;       // Fill color for remaining segments
}

const ProgressRing: React.FC<Props> = ({
    radius,
    size,
    segments,
    progress,
    rectWidth = 25,
    rectHeight = 9,
    rx = 3,
    ry = 10,
    activeColor = '#834BDD',
    inactiveColor = '#D9D9D9',
}) => {
    const center = size / 2;
    const filledSegments = Math.floor(progress * segments);
    const shapes = [];

    for (let i = 0; i < segments; i++) {
        const angle = (2 * Math.PI * i) / segments;
        const x = center + radius * Math.cos(angle) - rectWidth / 2;
        const y = center + radius * Math.sin(angle) - rectHeight / 2;

        shapes.push(
            <Rect
                key={i}
                x={x}
                y={y}
                width={rectWidth}
                height={rectHeight}
                rx={rx}
                ry={ry}
                fill={i < filledSegments ? activeColor : inactiveColor}
                transform={`rotate(${(angle * 180) / Math.PI}, ${x + rectWidth / 2}, ${y + rectHeight / 2})`}
            />
        );
    }

    return (
        <Svg width={size} height={size}>
            {shapes}
        </Svg>
    );
};

export default ProgressRing;
