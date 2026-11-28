"use client";

import { motion, useAnimationFrame, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring } from "motion/react";
import { useCallback, useRef, useState } from "react";

const BASE = { x: 143, y: 193 };
const LINK_1 = 125;
const LINK_2 = 100;
const MIN_REACH = Math.abs(LINK_1 - LINK_2) + 12;
const MAX_REACH = LINK_1 + LINK_2 - 8;
const SPRING = { stiffness: 90, damping: 18, mass: 0.8 };
const GRIPPER_SPRING = { stiffness: 400, damping: 25 };
const EASE = [0.22, 1, 0.36, 1] as const;

type Point = { x: number; y: number };

function clampTarget(point: Point): Point {
  const visible = {
    x: Math.min(450, Math.max(30, point.x)),
    y: Math.min(292, Math.max(34, point.y)),
  };
  const dx = visible.x - BASE.x;
  const dy = visible.y - BASE.y;
  const distance = Math.hypot(dx, dy) || 1;
  const reach = Math.min(MAX_REACH, Math.max(MIN_REACH, distance));
  return {
    x: BASE.x + (dx / distance) * reach,
    y: BASE.y + (dy / distance) * reach,
  };
}

function solveIk(point: Point): { shoulder: number; elbow: number } {
  const dx = point.x - BASE.x;
  const dy = point.y - BASE.y;
  const distanceSquared = dx * dx + dy * dy;
  const cosElbow = Math.min(1, Math.max(-1,
    (distanceSquared - LINK_1 ** 2 - LINK_2 ** 2) / (2 * LINK_1 * LINK_2),
  ));
  const elbow = Math.acos(cosElbow);
  const shoulder = Math.atan2(dy, dx) - Math.atan2(
    LINK_2 * Math.sin(elbow),
    LINK_1 + LINK_2 * Math.cos(elbow),
  );
  return { shoulder: shoulder * (180 / Math.PI), elbow: elbow * (180 / Math.PI) };
}

function forwardKinematics(shoulder: number, elbow: number): Point {
  const shoulderRad = shoulder * (Math.PI / 180);
  const elbowRad = elbow * (Math.PI / 180);
  return {
    x: BASE.x + LINK_1 * Math.cos(shoulderRad) + LINK_2 * Math.cos(shoulderRad + elbowRad),
    y: BASE.y + LINK_1 * Math.sin(shoulderRad) + LINK_2 * Math.sin(shoulderRad + elbowRad),
  };
}

export function RobotSimulation() {
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const armRef = useRef<SVGGElement>(null);
  const elbowRef = useRef<SVGGElement>(null);
  const toolRef = useRef<SVGGElement>(null);
  const targetRef = useRef<SVGGElement>(null);
  const trajectoryRef = useRef<SVGPathElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const clockHandRef = useRef<SVGPathElement>(null);
  const shoulderTextRef = useRef<HTMLSpanElement>(null);
  const telemetryRef = useRef<HTMLSpanElement>(null);
  const hoverRef = useRef(false);
  const reducedMotion = useReducedMotion();
  const [hovering, setHovering] = useState(false);
  const [gripping, setGripping] = useState(false);

  const shoulderTarget = useMotionValue(-35.5);
  const elbowTarget = useMotionValue(59.4);
  const shoulder = useSpring(shoulderTarget, SPRING);
  const elbow = useSpring(elbowTarget, SPRING);
  const cursorX = useSpring(336, SPRING);
  const cursorY = useSpring(157, SPRING);

  const updateArm = useCallback(() => {
    const shoulderAngle = shoulder.get();
    const elbowAngle = elbow.get();
    const target = { x: cursorX.get(), y: cursorY.get() };
    const tip = forwardKinematics(shoulderAngle, elbowAngle);

    armRef.current?.setAttribute("transform", `translate(${BASE.x} ${BASE.y}) rotate(${shoulderAngle})`);
    elbowRef.current?.setAttribute("transform", `translate(${LINK_1} 0) rotate(${elbowAngle})`);
    toolRef.current?.setAttribute("transform", `translate(${LINK_2} 0)`);
    if (targetRef.current) targetRef.current.setAttribute("transform", `translate(${target.x} ${target.y})`);
    trajectoryRef.current?.setAttribute(
      "d",
      `M ${tip.x} ${tip.y} Q ${(tip.x + target.x) / 2} ${(tip.y + target.y) / 2 - 22} ${target.x} ${target.y}`,
    );
    if (shoulderTextRef.current) shoulderTextRef.current.textContent = `${Math.round(shoulderAngle)}°`;
    if (telemetryRef.current) {
      telemetryRef.current.textContent = `01 ${Math.round(shoulderAngle)}°   02 ${Math.round(elbowAngle)}°`;
    }
  }, [shoulder, elbow, cursorX, cursorY]);

  useMotionValueEvent(shoulder, "change", updateArm);
  useMotionValueEvent(elbow, "change", updateArm);
  useMotionValueEvent(cursorX, "change", updateArm);
  useMotionValueEvent(cursorY, "change", updateArm);

  const setPose = useCallback((target: Point) => {
    const pose = solveIk(clampTarget(target));
    shoulderTarget.set(pose.shoulder);
    elbowTarget.set(pose.elbow);
    if (reducedMotion) {
      shoulder.jump(pose.shoulder);
      elbow.jump(pose.elbow);
    }
    cursorX.set(target.x);
    cursorY.set(target.y);
    if (reducedMotion) {
      cursorX.jump(target.x);
      cursorY.jump(target.y);
    }
  }, [shoulderTarget, elbowTarget, shoulder, elbow, cursorX, cursorY, reducedMotion]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const svg = svgRef.current;
    const matrix = svg?.getScreenCTM();
    if (!svg || !matrix) return;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const local = point.matrixTransform(matrix.inverse());
    const target = clampTarget({ x: local.x, y: local.y });
    setPose(target);

    if (stageRef.current && spotlightRef.current) {
      const bounds = stageRef.current.getBoundingClientRect();
      spotlightRef.current.style.transform = `translate3d(${event.clientX - bounds.left}px, ${event.clientY - bounds.top}px, 0) translate(-50%, -50%)`;
    }
  };

  const handleMouseEnter = () => {
    hoverRef.current = true;
    setHovering(true);
  };

  const handleMouseLeave = () => {
    hoverRef.current = false;
    setHovering(false);
    setGripping(false);
  };

  const handleMouseDown = () => setGripping(true);
  const handleMouseUp = () => setGripping(false);

  useAnimationFrame((time) => {
    if (reducedMotion) return;
    const clockSpeed = hoverRef.current ? 0.085 : 0.062;
    clockHandRef.current?.setAttribute("transform", `rotate(${(time * clockSpeed) % 360})`);

    if (hoverRef.current) return;
    const seconds = time / 1000;
    setPose({
      x: 250 + 78 * Math.sin(seconds * 0.43),
      y: 169 + 43 * Math.sin(seconds * 0.86),
    });
  });

  return (
    <div
      ref={stageRef}
      className="robot-stage"
      data-mode={hovering ? "tracking" : "idle"}
      data-gripping={gripping ? "true" : "false"}
      role="group"
      aria-label="Interactive two degree of freedom robotic arm simulation"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      <div ref={spotlightRef} className="stage-spotlight" aria-hidden="true" />
      <motion.div className="stage-topline mono" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE, delay: 0.06 }}>
        <span>LIVE SIMULATION</span>
        <motion.span key={hovering ? "tracking" : "idle"} className="stage-status" initial={{ opacity: 0.35, y: -2 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }}>
          <i className="status-dot">•</i> {hovering ? "TRACKING" : "IDLE"}
        </motion.span>
      </motion.div>
      <div className="stage-grid" />
      <svg ref={svgRef} className="robot-arm" viewBox="0 0 480 330" fill="none" aria-hidden="true">
        <path className="workbench-line" d="M55 286H424M94 286l49-93m0 0 105-75m0 0 88 39" />
        <path className="robot-base" d="M110 286h67l-9-28h-49z" />
        <path className="robot-mast" d="M143 258v-42" />

        <g ref={armRef} transform={`translate(${BASE.x} ${BASE.y}) rotate(-35.5)`}>
          <line className="robot-link link-one" x1="0" y1="0" x2={LINK_1} y2="0" />
          <g ref={elbowRef} transform={`translate(${LINK_1} 0) rotate(59.4)`}>
            <circle className="joint-ring elbow-ring" cx="0" cy="0" r="20" />
            <circle className="joint-core" cx="0" cy="0" r="5" />
            <line className="robot-link link-two" x1="0" y1="0" x2={LINK_2} y2="0" />
            <g ref={toolRef} transform={`translate(${LINK_2} 0)`}>
              <motion.g
                className="gripper-jaw gripper-upper"
                style={{ transformOrigin: "0px 0px" }}
                animate={{ rotate: gripping ? 12 : 0 }}
                transition={GRIPPER_SPRING}
              >
                <path d="M0 0 43-25 58-17 53-4" />
              </motion.g>
              <motion.g
                className="gripper-jaw gripper-lower"
                style={{ transformOrigin: "0px 0px" }}
                animate={{ rotate: gripping ? -12 : 0 }}
                transition={GRIPPER_SPRING}
              >
                <path d="M0 0 42 24 69 12 58 3" />
              </motion.g>
              <path className="gripper-palm" d="M0 0 10-2M0 0 10 2" />
            </g>
          </g>
        </g>

        <circle className="joint-ring shoulder-ring" cx={BASE.x} cy={BASE.y} r="21" />
        <circle className="joint-core" cx={BASE.x} cy={BASE.y} r="5" />
        <path ref={trajectoryRef} className="trajectory-arc" d="" />
        <g ref={targetRef} className="target-reticle">
          <circle r="10" />
          <path d="M-17 0h8m18 0h8M0-17v8m0 18v8" />
          <circle className="target-center" r="2" />
        </g>
        <g className="clock-dial" transform="translate(384 220)">
          <circle r="22" />
          <path ref={clockHandRef} d="M0 0v-11m0 11 8 5" />
        </g>
      </svg>
      <motion.div className="stage-label label-joint mono" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE, delay: 0.24 }}>
        JOINT 01 <b ref={shoulderTextRef}>−36°</b>
      </motion.div>
      <motion.div className="stage-label label-target mono" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE, delay: 0.3 }}>
        TARGET <b>2-DOF</b><small>INVERSE KINEMATICS</small>
      </motion.div>
      <motion.div className="stage-footer mono" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE, delay: 0.36 }}>
        <span>ARM-02 / POSE</span><span ref={telemetryRef}>01 −35° &nbsp; 02 59°</span>
      </motion.div>
    </div>
  );
}
