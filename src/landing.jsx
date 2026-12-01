import { createRoot } from 'react-dom/client';
import SlideCommit from './react-bits/SlideCommit/SlideCommit';
import TechText from './react-bits/TechText/TechText';
import './landing.css';

const title = document.getElementById('tech-wordmark');
const launch = document.getElementById('launch-control');
const destination = launch.querySelector('a').href;

createRoot(title).render(
  <TechText
    text="TEXT TO LEARN"
    fontFamily="Inter, system-ui, sans-serif"
    fontSize={64}
    fontWeight={800}
    color="#FFF4EA"
    accentColor="#FF8A4D"
    reveal="letter"
    draggable={false}
    intro="none"
  />
);

createRoot(launch).render(
  <SlideCommit
    className="launch-slider"
    label="Slide to launch"
    doneLabel="Started"
    trackColor="#2E1912"
    handleColor="#FF8A48"
    successColor="#22C55E"
    width={252}
    height={58}
    radius={29}
    holdMs={1400}
    onDone={() => window.setTimeout(() => window.location.assign(destination), 750)}
  />
);
