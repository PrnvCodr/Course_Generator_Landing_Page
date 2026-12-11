import { createRoot } from 'react-dom/client';
import SlideCommit from './react-bits/SlideCommit/SlideCommit';
import TechText from './react-bits/TechText/TechText';
import './landing.css';

const title = document.getElementById('tech-wordmark');
const launch = document.getElementById('launch-control');
const destination = launch.querySelector('a').href;
const palette = getComputedStyle(document.documentElement);

function siteColor(name) {
  return palette.getPropertyValue(`--site-${name}`).trim();
}

function launchAfterConfirmation() {
  // Give the success state time to paint before starting the navigation delay.
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      window.setTimeout(() => window.location.assign(destination), 1000);
    });
  });
}

createRoot(title).render(
  <TechText
    text="TEXT TO LEARN"
    fontFamily="Inter, system-ui, sans-serif"
    fontSize={64}
    fontWeight={800}
    color={siteColor('text')}
    accentColor={siteColor('accent-mid')}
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
    trackColor={siteColor('accent-subtle')}
    handleColor={siteColor('accent')}
    successColor={siteColor('confirmation')}
    width={252}
    height={58}
    radius={29}
    holdMs={1800}
    onDone={launchAfterConfirmation}
  />
);
