/* ALL TEXTS OF THE SITE THAT CHANGE OFTEN ARE HERE.

   To add a project, copy one { ... } block below, change the texts and give it
   a new id. It then appears in the robot crowd and on the conveyor belt.

   robot:  name of a drawing in robots.js
   done:   write true to get the heading "What I did" instead of "What I do"
   photos: files in the "images" folder. Leave the list empty if there are none. */

const PROJECTS = [
  {
    id: 'booster',
    name: 'Booster T1',
    robot: 'humanoid',
    role: 'Hardware, teleoperation and research, since October 2026',
    intro: 'Aalto Robotics Club’s humanoid arrived partly broken. We are repairing it, modifying it and training it.',
    mine: [
      'Repair or replace broken parts.',
      'Integrate five-fingered Inspire hands.',
      'Develop teleoperation, so the hands follow a person wearing motion capture gloves.',
      'Train policies in simulation.'
    ],
    extra: {
      title: 'Research: two humanoids, one object',
      text: 'Since December 2026 I have been a research assistant for credits in the Aalto Robot Learning Group. I study how two humanoids can carry objects together.'
    },
    team: 'Trains walking policies in simulation, builds new mechanics and electronics, and develops speech and interaction.',
    link: ['Project page of the club', 'https://site.aaltoroboticsclub.fi/projects/humanoid-booster-t1'],
    photos: [
      { file: 'booster-1.jpg', alt: 'A silver and black humanoid robot lying in a cardboard box with its arms behind its head', text: 'The Booster T1 taking it easy in its box.' }
    ],
    tech: ['ROS 2', 'Isaac Sim / Lab', 'MuJoCo', 'PyTorch', 'Machine learning', 'OptiTrack', 'Inspire hands', 'Rokoko gloves']
  },
  {
    id: 'courier',
    name: 'Courier Robot',
    robot: 'courier',
    done: true,
    role: 'Embedded team lead, since May 2026',
    intro: 'A mobile robot for autonomous indoor deliveries, built by members of Aalto Robotics Club. At the NORDEEP summit I drove the prototype around, delivering coffee to attendees while presenting it.',
    mine: [
      'Led an embedded team of six, responsible for firmware, sensor data, motor control and safety.',
      'Connected the STM32 to the Jetson with micro-ROS over UART.',
      'Set up the UART and CAN buses and their wiring.',
      'Implemented BLDC motor control, manual teleoperation and odometry from the wheel encoders.',
      'Containerised the team’s build environment.'
    ],
    team: 'Mechanics, electronics, mapping and navigation. I also took part in the autonomy team, working on autonomous navigation. The next milestone is a fully autonomous delivery.',
    link: ['Project page of the club', 'https://site.aaltoroboticsclub.fi/projects/courier-robot'],
    photos: [
      { file: 'courier-1.jpg', alt: 'The Courier Robot prototype: an aluminium frame on wheels with a scissor lift, a wooden top and visible wiring', text: 'The prototype, with its scissor lift and electronics.' }
    ],
    tech: ['C/C++', 'Zephyr RTOS', 'micro-ROS', 'ROS 2', 'STM32', 'Jetson Orin Nano', 'UART, CAN', 'Localization & mapping', 'Perception']
  },
  {
    id: 'rover',
    name: 'Rover Challenge',
    robot: 'rover',
    role: 'Autonomy team, since November 2026',
    intro: 'The European Rover Challenge is a competition for student-built Mars rovers. Aalto Robotics Club and Aalto Space Association enter it as a joint team.',
    mine: ['Starting work on the rover’s autonomous navigation. The project is at an early stage, so results will follow here.'],
    photos: [],
    tech: []
  },
  {
    id: 'boxing',
    name: 'Robot boxing',
    robot: 'boxer',
    role: 'Robot learning, since December 2026',
    intro: 'In Robot Sports League U, university robotics clubs compete in humanoid boxing. We take part with Aalto Robotics Club.',
    mine: ['Work on training our own boxing policies in simulation. This one is also at an early stage.'],
    photos: [],
    tech: []
  }
];

/* level: 0 to 100 */
const SKILLS = [
  { name: 'C/C++', level: 75, where: 'Courier Robot firmware' },
  { name: 'Python', level: 55, where: 'Research' },
  { name: 'Microcontrollers', level: 55, where: 'STM32, ESP32, Arduino' },
  { name: 'ROS 2 and micro-ROS', level: 50, where: 'Courier Robot, Booster T1' },
  { name: 'Zephyr RTOS', level: 50, where: 'Courier Robot firmware' },
  { name: 'Simulation and machine learning', level: 45, where: 'Research, robot boxing' },
  { name: 'PLC', level: 35, where: 'CODESYS coursework' }
];
