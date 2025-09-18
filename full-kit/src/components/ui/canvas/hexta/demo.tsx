import Particles from './particles';

const HextaParticlesDemo = (props: any) => {
  return (
<div style={props.style} className={props.className}>
  <Particles
  className = {props.className}
  quantity = {props.quantity}
  staticity = {props.staticity}
  ease = {props.ease}
  size = {props.size}
  refresh = {props.refresh}
  color = {props.color}
  vx = {props.vx}
  vy = {props.vy}
  />
</div>
  )
}
export default HextaParticlesDemo;